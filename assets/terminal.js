const scenarios = {
 hello: {
  challenge: '¿Qué comando revisa el código sin ejecutar el programa?',
  code: '"hello, world"',
  output: 'hello, world'
 },
 borrow: {
  challenge: '¿Por qué best se puede leer hasta la aserción?',
  code: 'let name = "orbit"\nlet best = longer(name, "sun")\nassert best.len() == 5',
  output: 'La aserción se cumple.'
 },
 move: {
  challenge: 'Localiza el movimiento que entra en conflicto con la vista.',
  code: 'let name = "orbit"\nlet best = longer(name, "sun")\nlet _ = move name\nassert best.len() == 5'
 }
}
const exercise = document.querySelector('#scenario')
const form = document.querySelector('#command-form')
const input = document.querySelector('#command')
const output = document.querySelector('#terminal-output')
const scenario = () => scenarios[exercise.value]

function write(text) {
 const line = document.createElement('span')
 line.textContent = text + '\n'
 output.append(line)
 if (output.childElementCount > 40) output.firstElementChild.remove()
 output.scrollTop = output.scrollHeight
}

function run(text) {
 const command = text.trim().replace(/\s+/g, ' ')
 switch (command) {
  case 'clear':
   output.replaceChildren()
   break
  case 'blood check':
  case 'blood test':
  case 'blood run':
   if (exercise.value === 'move') {
    write('› ' + command + '\n[Simulación] El caso se rechaza: best todavía usa una vista de name después del move. Quita el movimiento o úsalo después de la última consulta.')
    break
   }
   write('› ' + command + '\n[Simulación] ' + ({
    'blood check': 'Comprobación del caso terminada.',
    'blood test': 'La prueba de este escenario pasa.',
    'blood run': scenario().output
   })[command])
   break
  default:
   write('Comandos disponibles: blood check, blood test, blood run y clear.')
 }
}

function showExercise() {
 document.querySelector('#challenge').textContent = scenario().challenge
 document.querySelector('#sample').textContent = scenario().code
 output.replaceChildren()
 write('Prueba blood check, blood test o blood run.')
}
exercise.addEventListener('change', showExercise)
form.addEventListener('submit', event => {
 event.preventDefault()
 run(input.value)
 input.value = ''
})
document.querySelectorAll('[data-command]').forEach(button => {
 button.addEventListener('click', () => run(button.dataset.command))
})
showExercise()
