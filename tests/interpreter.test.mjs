import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {execute} from '../assets/blood-browser.mjs'

const examples = {
  saludo: 'Hola, Marte',
  valores: '12',
  rangos: '12',
  propiedad: '5',
  efectos: 'Puntos: 7',
  proyecto: 'marte',
  memoria: '5'
}

function source(name) {
  return readFileSync(new URL('../_includes/ejemplos/' + name + '.blood', import.meta.url), 'utf8')
}

for (const [name, expected] of Object.entries(examples)) {
  test('el ejemplo ' + name + ' ejecuta y pasa sus pruebas', () => {
    const code = source(name)
    assert.equal(execute(code, 'run').trim(), expected)
    const result = execute(code, 'test')
    assert.match(result, /✓/)
    assert.doesNotMatch(result, /✗/)
  })
}

test('la vista prestada no sobrevive al texto temporal de otra función', () => {
  const code = `fn vista(texto: str) -> view str { texto }
fn nombre_temporal(nombre: str) -> view str { vista("Hola, $nombre") }
pub fn main() { dbg(nombre_temporal("Marte")) }`
  assert.throws(() => execute(code, 'run'), /texto temporal.*salió del ámbito/)
})

test('una vista de un literal funciona dentro del bloque que hace la llamada', () => {
  assert.equal(execute('fn vista(x: str) -> view str { x } fn main() { let v = vista("Marte") dbg(v) }', 'run'), 'Marte\n')
})

test('señala la lectura de la vista después de mover su propietario', () => {
  const code = source('memoria').replace('// let _ = move nombre', 'let _ = move nombre')
  assert.throws(() => execute(code, 'run'), /la vista «vista» todavía usa «nombre», que se movió/)
})

test('mantiene la salida anterior si aparece un error', () => {
  assert.throws(() => execute('fn main() { dbg("antes") assert false }', 'run'),
    error => error.output === 'antes\n' && /aserción/.test(error.message))
})

test('indica dónde empezó un bloque sin cerrar', () => {
  assert.throws(() => execute('fn main() {\n  dbg(2)\n', 'check'), /Línea 3:.*abierto en la línea 1/)
})
