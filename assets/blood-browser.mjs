const MAX_U64 = (1n << 64n) - 1n
const MAX_TEXT = 20_000
const precedence = new Map([
  ['||', 1], ['&&', 2], ['==', 3], ['!=', 3],
  ['<', 4], ['<=', 4], ['>', 4], ['>=', 4],
  ['+', 5], ['-', 5], ['*', 6], ['/', 6], ['%', 6]
])

function error(token, message) {
  throw new Error(`Línea ${token.line}: ${message}`)
}

function tokenize(source) {
  const pattern = /(?<space>\s+|\/\/[^\n]*)|(?<string>"(?:[^"\\\n]|\\.)*")|(?<number>\d(?:_?\d)*(?:u64)?\b)|(?<name>[A-Za-z_]\w*)|(?<symbol>\.\.=|\.\.|->|==|!=|<=|>=|\|\||&&|\+=|-=|[{}():,.?=+*/%<>!\-])/y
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
      const names = new Set()
      const parameters = this.list(')', () => {
        const token = this.name()
        if (names.has(token.text)) error(token, `el parámetro «${token.text}» ya está declarado.`)
        names.add(token.text)
        this.expect(':')
        return {token, type: this.type()}
      })
      let type = null
      if (this.accept('->')) {
        if (this.accept('view')) {
          this.expect('str')
          type = 'view str'
        } else {
          type = this.type()
        }
      }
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
    const opening = this.next
    this.expect('{')
    const statements = []
    while (!this.accept('}')) {
      if (this.next.kind === 'end') error(this.next, `falta cerrar con «}» el bloque abierto en la línea ${opening.line}.`)
      statements.push(this.statement())
    }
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
      let no = []
      if (this.accept('else')) {
        no = this.next.text === 'if' ? [{kind: 'expression', value: this.primary()}] : this.block()
      }
      return {kind: 'if', token, condition, yes, no}
    }
    if (this.accept('move')) return {kind: 'move', token, name: this.name().text}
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
const stringReference = Symbol('stringReference')

function binding(name, value) {
  return {name, value, version: {}, movedAt: null}
}

function reference(owner, view = null) {
  return {kind: stringReference, owner, version: owner.version, view}
}

function read(value, token) {
  if (value?.kind !== stringReference) return value
  const {owner, version, view} = value
  if (owner.version !== version) {
    const changed = version.invalidation
    if (view && changed) {
      error(token, `la vista «${view}» todavía usa «${owner.name}», que se ${changed.action} en la línea ${changed.line}. Usa la vista antes o crea una copia con .to_owned().`)
    }
    error(token, `la vista de «${owner.name}» ya no es válida: su propietario salió del ámbito.`)
  }
  return owner.value
}

function newScope(parent) {
  return {bindings: new Map(parent?.bindings), locals: new Set()}
}

function lookup(scope, name, token) {
  const place = scope.bindings.get(name)
  if (!place) error(token, `nombre desconocido «${name}».`)
  if (place.movedAt !== null) error(token, `«${name}» ya se movió en la línea ${place.movedAt}.`)
  return place
}

function valueOf(place, token) {
  const value = place.value
  if (value?.kind === stringReference) {
    read(value, token)
    return value
  }
  return typeof value === 'string' ? reference(place) : value
}

function invalidate(place, action, token) {
  place.version.invalidation = token ? {action, line: token.line} : null
  place.version = {}
}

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
  let length = text.length
  return text.replace(/\$([A-Za-z_]\w*)/g, (original, name) => {
    const replacement = String(read(valueOf(lookup(scope, name, token), token), token))
    length += replacement.length - original.length
    if (length > MAX_TEXT) error(token, 'el texto supera el límite de tamaño de la terminal.')
    return replacement
  })
}

function executor(functions) {
  let steps = 0
  let output = ''
  function tick(token) {
    if (++steps > 20000) error(token, 'se alcanzó el límite de pasos.')
  }
  function print(text, token) {
    if (output.length + text.length > MAX_TEXT) error(token, 'se alcanzó el límite de salida.')
    output += text
  }

  function scalar(node, scope) {
    return read(evaluate(node, scope), node.token ?? {line: 1})
  }

  function evaluate(node, scope) {
    const {token, kind} = node
    if (kind === 'number') return u64(BigInt(token.text.replace(/u64$/, '').replaceAll('_', '')), token)
    if (kind === 'string') return stringValue(token, scope)
    if (kind === 'bool') return node.value
    if (kind === 'name') return valueOf(lookup(scope, node.name, token), token)
    if (kind === 'move') {
      const place = lookup(scope, node.name, token)
      if (place.value?.kind === stringReference) error(token, `«${node.name}» es un préstamo y no se puede mover.`)
      if (typeof place.value !== 'string') return place.value
      invalidate(place, 'movió', token)
      place.movedAt = token.line
      return place.value
    }
    if (kind === 'not') return !bool(scalar(node.value, scope), token)
    if (kind === 'binary') {
      const left = scalar(node.left, scope)
      if (token.text === '&&') return bool(left, token) && bool(scalar(node.right, scope), token)
      if (token.text === '||') return bool(left, token) || bool(scalar(node.right, scope), token)
      return binary(token.text, left, scalar(node.right, scope), token)
    }
    if (kind === 'if') return block(bool(scalar(node.condition, scope), token) ? node.yes : node.no, newScope(scope))
    const args = node.args.map(arg => evaluate(arg, scope))
    const debug = node.name === 'dbg' && !functions.has('dbg')
    if (node.name === 'std.sys.Stdio.write_out' || debug) {
      if (args.length !== 1) error(token, 'se esperaba un argumento.')
      const value = read(args[0], token)
      if (node.name === 'std.sys.Stdio.write_out') {
        ensureType(value, 'str', token)
        print(value, token)
      } else {
        print(String(value) + '\n', token)
        return args[0]
      }
      return
    }
    const method = node.name.match(/^([A-Za-z_]\w*)\.(len|clone|to_owned)$/)
    if (method) {
      const [, name, operation] = method
      const receiver = valueOf(lookup(scope, name, token), token)
      const value = read(receiver, token)
      if (args.length || typeof value !== 'string') error(token, `este modo admite .${operation}() en variables str.`)
      if (operation === 'len') return BigInt(new TextEncoder().encode(value).length)
      return value
    }
    const borrowedArgs = args.map(value => {
      if (typeof value !== 'string') return value
      // An argument without a binding belongs to the calling block.
      const owner = binding('texto temporal', value)
      scope.locals.add(owner)
      return reference(owner)
    })
    return call(node.name, borrowedArgs, token)
  }

  function block(statements, scope) {
    // A block can transfer an owned string out as its result. A view keeps its original owner.
    function leave(value) {
      if (value?.kind === stringReference && !value.view && scope.locals.has(value.owner)) {
        return read(value, {line: 1})
      }
      return value
    }

    try {
      let result
      for (const statement of statements) {
        tick(statement.token ?? statement.name ?? statement.value?.token ?? {line: 1})
        const {kind, name, value, token} = statement
        result = undefined
        if (kind === 'let') {
          const assigned = evaluate(value, scope)
          const raw = read(assigned, name)
          ensureType(raw, statement.type, name)
          if (name.text === '_') continue
          const borrowed = assigned?.kind === stringReference && assigned.view
          const place = binding(name.text, borrowed ? {...assigned, view: name.text} : raw)
          scope.bindings.set(name.text, place)
          scope.locals.add(place)
        } else if (kind === 'set') {
          const place = statement.op === '=' ? scope.bindings.get(name.text) : lookup(scope, name.text, name)
          if (!place) error(name, `nombre desconocido «${name.text}».`)
          if (place.value?.kind === stringReference) error(name, `«${name.text}» es un préstamo de solo lectura.`)
          const assigned = scalar(value, scope)
          if (typeof assigned !== typeof place.value) error(name, 'la asignación cambia el tipo del valor.')
          if (typeof place.value === 'string') invalidate(place, 'modificó', name)
          place.value = statement.op === '=' ? assigned : binary(statement.op[0], place.value, assigned, name)
          place.movedAt = null
        } else if (kind === 'assert') {
          if (value.kind === 'binary' && value.token.text === '==') {
            const actual = scalar(value.left, scope)
            const expected = scalar(value.right, scope)
            if (!binary('==', actual, expected, value.token)) {
              const display = operand => typeof operand === 'string'
                ? JSON.stringify(operand.slice(0, 60)) + (operand.length > 60 ? '…' : '')
                : String(operand)
              error(token, `la aserción es falsa: se obtuvo ${display(actual)} y se esperaba ${display(expected)}.`)
            }
          } else if (!bool(scalar(value, scope), token)) {
            error(token, 'la aserción es falsa.')
          }
        } else if (kind === 'return') {
          throw {kind: returned, value: value ? evaluate(value, scope) : undefined}
        } else if (kind === 'for') {
          const start = u64(scalar(statement.start, scope), token)
          const end = u64(scalar(statement.end, scope), token) + (statement.inclusive ? 1n : 0n)
          for (let index = start; index < end; index++) {
            tick(token)
            const local = newScope(scope)
            local.bindings.set(name.text, binding(name.text, index))
            block(statement.body, local)
          }
        } else {
          result = evaluate(value, scope)
        }
      }
      return leave(result)
    } catch (signal) {
      if (signal.kind === returned) signal.value = leave(signal.value)
      throw signal
    } finally {
      for (const place of scope.locals) invalidate(place, 'liberó')
    }
  }

  let depth = 0
  function call(name, args, token) {
    const fn = functions.get(name)
    if (!fn) error(token, `función no disponible «${name}».`)
    if (args.length !== fn.parameters.length) error(token, 'cantidad de argumentos incorrecta.')
    if (depth >= 64) error(token, 'se alcanzó el límite de llamadas anidadas.')
    const scope = newScope()
    fn.parameters.forEach(({token: parameter, type}, index) => {
      const argument = args[index]
      const raw = read(argument, token)
      ensureType(raw, type, parameter)
      const parameterValue = type === 'str'
        ? reference(argument.owner, parameter.text)
        : raw
      scope.bindings.set(parameter.text, binding(parameter.text, parameterValue))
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
    if (!fn.type) return
    if (fn.type === 'view str') {
      if (result?.kind !== stringReference) error(token, 'una vista debe referirse a un texto existente fuera de la función.')
      ensureType(read(result, token), 'str', token)
      return {...result, view: name}
    }
    if (fn.type === 'str' && result?.kind === stringReference && result.view) {
      error(token, 'la función devuelve un préstamo; declara view str o crea una copia.')
    }
    const value = read(result, token)
    ensureType(value, fn.type, token)
    return value
  }

  return {call, block, get output() { return output }}
}

export function execute(source, command) {
  if (source.length > 12000) throw new Error('El código supera el límite de 12 000 caracteres.')
  const {functions, tests} = new Parser(source).program()
  const runtime = executor(functions)
  if (command === 'check') return 'Sintaxis reconocida por el intérprete web.'
  if (command === 'run') {
    try {
      runtime.call('main', [], {line: 1})
    } catch (failure) {
      failure.output = runtime.output
      throw failure
    }
    return runtime.output || '(El programa no imprimió texto.)'
  }
  if (command !== 'test') throw new Error('Comando no disponible.')
  if (!tests.length) return 'No hay pruebas. Añade un bloque test con una aserción.'
  const results = tests.map(({name, body}) => {
    const start = runtime.output.length
    let result
    try {
      runtime.block(body, newScope())
      result = `✓ ${name}`
    } catch (failure) {
      result = `✗ ${name}: ${failure.message ?? 'return fuera de una función.'}`
    }
    const log = runtime.output.slice(start).trimEnd()
    return log ? result + '\n' + log : result
  })
  return results.join('\n')
}
