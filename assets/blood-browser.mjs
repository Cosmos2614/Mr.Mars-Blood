const MAX_U64 = (1n << 64n) - 1n
const precedence = new Map([
  ['||', 1], ['&&', 2], ['==', 3], ['!=', 3],
  ['<', 4], ['<=', 4], ['>', 4], ['>=', 4],
  ['+', 5], ['-', 5], ['*', 6], ['/', 6], ['%', 6]
])

function error(token, message) {
  throw new Error(`Línea ${token.line}: ${message}`)
}

function tokenize(source) {
  const pattern = /(?<space>\s+|\/\/[^\n]*)|(?<string>"(?:[^"\\\n]|\\.)*")|(?<number>\d+(?:u64)?\b)|(?<name>[A-Za-z_]\w*)|(?<symbol>\.\.=|\.\.|->|==|!=|<=|>=|\|\||&&|\+=|-=|[{}():,.?=+*/%<>!\-])/y
  const tokens = []
  let line = 1
  while (pattern.lastIndex < source.length) {
    const start = pattern.lastIndex
    const match = pattern.exec(source)
    if (!match) error({line}, `símbolo no admitido «${source[start]}».`)
    const kind = Object.keys(match.groups).find(key => match.groups[key] !== undefined)
    if (kind !== 'space') tokens.push({kind, text: match[0], line})
    line += match[0].split('\n').length - 1
  }
  tokens.push({kind: 'end', text: '', line})
  return tokens
}

class Parser {
  constructor(source) {
    this.tokens = tokenize(source)
    this.index = 0
  }

  get next() { return this.tokens[this.index] }
  take() { return this.tokens[this.index++] }

  accept(text) {
    if (this.next.kind === 'end' || this.next.text !== text) return false
    this.take()
    return true
  }

  expect(text) {
    if (!this.accept(text)) error(this.next, `se esperaba «${text}».`)
  }

  expectKind(kind, description) {
    if (this.next.kind !== kind) error(this.next, `se esperaba ${description}.`)
    return this.take()
  }

  name() { return this.expectKind('name', 'un nombre') }

  path() {
    let path = this.name().text
    while (this.accept('.')) path += '.' + this.name().text
    return path
  }

  type() {
    const token = this.name()
    if (!['u64', 'str', 'bool'].includes(token.text)) error(token, 'este modo admite u64, str y bool.')
    return token.text
  }

  list(close, read) {
    const items = []
    if (!this.accept(close)) {
      do { items.push(read()) } while (this.accept(',') && this.next.text !== close)
      this.expect(close)
    }
    return items
  }

  program() {
    const functions = new Map()
    const tests = []
    if (this.accept('namespace')) this.path()
    while (this.next.kind !== 'end') {
      if (this.accept('test')) {
        const name = this.expectKind('string', 'el nombre de la prueba entre comillas')
        tests.push({name: name.text.slice(1, -1), body: this.block()})
        continue
      }
      this.accept('pub') || this.accept('priv')
      this.expect('fn')
      const name = this.name()
      this.expect('(')
      const parameters = this.list(')', () => {
        const token = this.name()
        this.expect(':')
        return {token, type: this.type()}
      })
      const type = this.accept('->') ? this.type() : null
      for (const [clause, allowed] of [['needs', 'std.sys.Stdio'], ['fails', 'std.sys.IoError']]) {
        if (!this.accept(clause)) continue
        this.expect('{')
        for (const entry of this.list('}', () => this.path())) {
          if (entry !== allowed) error(name, `«${entry}» no está disponible en este modo.`)
        }
      }
      if (functions.has(name.text)) error(name, 'la función ya está definida.')
      functions.set(name.text, {parameters, type, body: this.block()})
    }
    return {functions, tests}
  }

  block() {
    this.expect('{')
    const statements = []
    while (!this.accept('}')) statements.push(this.statement())
    return statements
  }

  statement() {
    const token = this.next
    if (this.accept('let')) {
      const name = this.name()
      const type = this.accept(':') ? this.type() : null
      this.expect('=')
      return {kind: 'let', name, type, value: this.expression()}
    }
    if (this.accept('assert')) return {kind: 'assert', token, value: this.expression()}
    if (this.accept('return')) {
      const value = this.next.line === token.line && this.next.text !== '}' ? this.expression() : null
      return {kind: 'return', value}
    }
    if (this.accept('for')) {
      const name = this.name()
      this.expect('in')
      const start = this.expression()
      const inclusive = this.accept('..=')
      if (!inclusive) this.expect('..')
      const end = this.expression()
      return {kind: 'for', token, name, start, end, inclusive, body: this.block()}
    }
    const value = this.expression()
    if (value.kind === 'name' && ['=', '+=', '-='].includes(this.next.text)) {
      return {kind: 'set', name: token, op: this.take().text, value: this.expression()}
    }
    return {kind: 'expression', value}
  }

  expression(minimum = 1) {
    let value = this.primary()
    while ((precedence.get(this.next.text) ?? 0) >= minimum) {
      const token = this.take()
      value = {kind: 'binary', token, left: value, right: this.expression(precedence.get(token.text) + 1)}
    }
    return value
  }

  primary() {
    const token = this.next
    if (this.accept('if')) {
      const condition = this.expression()
      const yes = this.block()
      const no = this.accept('else') ? this.block() : []
      return {kind: 'if', token, condition, yes, no}
    }
    if (this.accept('!')) return {kind: 'not', token, value: this.primary()}
    if (this.accept('(')) {
      const value = this.expression()
      this.expect(')')
      return value
    }
    if (token.kind === 'number' || token.kind === 'string') {
      this.take()
      return {kind: token.kind, token}
    }
    const name = this.path()
    if (this.accept('(')) {
      const args = this.list(')', () => this.expression())
      const propagates = this.accept('?')
      if (propagates && name !== 'std.sys.Stdio.write_out') error(token, '«?» solo está disponible con write_out en este modo.')
      return {kind: 'call', token, name, args}
    }
    if (name === 'true' || name === 'false') return {kind: 'bool', value: name === 'true'}
    return {kind: 'name', token, name}
  }
}

const returned = Symbol('return')

function u64(value, token) {
  if (typeof value !== 'bigint') error(token, 'se esperaba un entero u64.')
  if (value < 0n || value > MAX_U64) error(token, 'el resultado queda fuera del rango u64.')
  return value
}

function bool(value, token) {
  if (typeof value !== 'boolean') error(token, 'se esperaba un valor bool.')
  return value
}

function binary(op, left, right, token) {
  if (op === '==' || op === '!=') {
    if (typeof left !== typeof right) error(token, 'los valores tienen tipos distintos.')
    return op === '==' ? left === right : left !== right
  }
  const a = u64(left, token)
  const b = u64(right, token)
  switch (op) {
    case '<': return a < b
    case '<=': return a <= b
    case '>': return a > b
    case '>=': return a >= b
    case '+': return u64(a + b, token)
    case '-': return u64(a - b, token)
    case '*': return u64(a * b, token)
    case '/':
    case '%':
      if (b === 0n) error(token, 'división entre cero.')
      return op === '/' ? a / b : a % b
  }
}

function ensureType(value, type, token) {
  if (!type) return
  const expected = {str: 'string', bool: 'boolean', u64: 'bigint'}[type]
  if (typeof value !== expected) error(token, `se esperaba un valor ${type}.`)
}

function stringValue(token, scope) {
  let text
  try { text = JSON.parse(token.text) } catch { error(token, 'cadena o secuencia de escape no admitida.') }
  if (text.includes('${')) error(token, 'usa interpolación simple, por ejemplo "$nombre".')
  return text.replace(/\$([A-Za-z_]\w*)/g, (original, name) => {
    if (!scope.has(name)) error(token, `nombre desconocido «${name}».`)
    return String(scope.get(name).value)
  })
}

function executor(functions) {
  let steps = 0
  let output = ''
  function tick(token) {
    if (++steps > 20000) error(token, 'se alcanzó el límite de pasos.')
  }
  function print(text, token) {
    if (output.length + text.length > 20000) error(token, 'se alcanzó el límite de salida.')
    output += text
  }

  function evaluate(node, scope) {
    const {token, kind} = node
    if (kind === 'number') return u64(BigInt(token.text.replace(/u64$/, '')), token)
    if (kind === 'string') return stringValue(token, scope)
    if (kind === 'bool') return node.value
    if (kind === 'name') {
      if (!scope.has(node.name)) error(token, `nombre desconocido «${node.name}».`)
      return scope.get(node.name).value
    }
    if (kind === 'not') return !bool(evaluate(node.value, scope), token)
    if (kind === 'binary') {
      const left = evaluate(node.left, scope)
      if (token.text === '&&') return bool(left, token) && bool(evaluate(node.right, scope), token)
      if (token.text === '||') return bool(left, token) || bool(evaluate(node.right, scope), token)
      return binary(token.text, left, evaluate(node.right, scope), token)
    }
    if (kind === 'if') return block(bool(evaluate(node.condition, scope), token) ? node.yes : node.no, new Map(scope))
    const args = node.args.map(arg => evaluate(arg, scope))
    if (node.name === 'std.sys.Stdio.write_out' || node.name === 'dbg') {
      if (args.length !== 1) error(token, 'se esperaba un argumento.')
      if (node.name === 'std.sys.Stdio.write_out') {
        ensureType(args[0], 'str', token)
        print(args[0], token)
      } else {
        print(String(args[0]) + '\n', token)
      }
      return
    }
    if (node.name.endsWith('.len')) {
      const value = scope.get(node.name.slice(0, -4))?.value
      if (args.length || typeof value !== 'string') error(token, 'este modo admite .len() en variables str.')
      return BigInt(new TextEncoder().encode(value).length)
    }
    return call(node.name, args, token)
  }

  function block(statements, scope) {
    let result
    for (const statement of statements) {
      tick(statement.token ?? statement.name ?? statement.value?.token ?? {line: 1})
      const {kind, name, value, token} = statement
      result = undefined
      if (kind === 'let') {
        const assigned = evaluate(value, scope)
        ensureType(assigned, statement.type, name)
        scope.set(name.text, {value: assigned})
      } else if (kind === 'set') {
        const place = scope.get(name.text)
        if (!place) error(name, `nombre desconocido «${name.text}».`)
        const assigned = evaluate(value, scope)
        if (typeof assigned !== typeof place.value) error(name, 'la asignación cambia el tipo del valor.')
        place.value = statement.op === '=' ? assigned : binary(statement.op[0], place.value, assigned, name)
      } else if (kind === 'assert') {
        if (!bool(evaluate(value, scope), token)) error(token, 'la aserción es falsa.')
      } else if (kind === 'return') {
        throw {kind: returned, value: value ? evaluate(value, scope) : undefined}
      } else if (kind === 'for') {
        const start = u64(evaluate(statement.start, scope), token)
        const end = u64(evaluate(statement.end, scope), token) + (statement.inclusive ? 1n : 0n)
        for (let index = start; index < end; index++) {
          tick(token)
          const local = new Map(scope)
          local.set(name.text, {value: index})
          block(statement.body, local)
        }
      } else {
        result = evaluate(value, scope)
      }
    }
    return result
  }

  let depth = 0
  function call(name, args, token) {
    const fn = functions.get(name)
    if (!fn) error(token, `función no disponible «${name}».`)
    if (args.length !== fn.parameters.length) error(token, 'cantidad de argumentos incorrecta.')
    if (depth >= 64) error(token, 'se alcanzó el límite de llamadas anidadas.')
    const scope = new Map()
    fn.parameters.forEach(({token: parameter, type}, index) => {
      ensureType(args[index], type, parameter)
      scope.set(parameter.text, {value: args[index]})
    })
    let result
    depth++
    try {
      result = block(fn.body, scope)
    } catch (signal) {
      if (signal.kind !== returned) throw signal
      result = signal.value
    } finally {
      depth--
    }
    ensureType(result, fn.type, token)
    return result
  }

  return {call, block, get output() { return output }}
}

export function execute(source, command) {
  if (source.length > 12000) throw new Error('El código supera el límite de 12 000 caracteres.')
  const {functions, tests} = new Parser(source).program()
  const runtime = executor(functions)
  if (command === 'check') return 'Sintaxis reconocida por el intérprete web.'
  if (command === 'run') {
    runtime.call('main', [], {line: 1})
    return runtime.output || '(El programa no imprimió texto.)'
  }
  if (command !== 'test') throw new Error('Comando no disponible.')
  if (!tests.length) return 'No hay pruebas. Añade un bloque test con una aserción.'
  const results = tests.map(({name, body}) => {
    try {
      runtime.block(body, new Map())
      return `✓ ${name}`
    } catch (failure) {
      return `✗ ${name}: ${failure.message ?? 'return fuera de una función.'}`
    }
  })
  return runtime.output + results.join('\n')
}
