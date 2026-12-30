const form = document.querySelector('#blood-terminal')
const editor = document.querySelector('#blood-source')
const output = document.querySelector('#blood-output')
const stop = document.querySelector('#blood-stop')
const controls = form.querySelectorAll('button[type="submit"]')
let active = null
let deadline

function finish(text) {
  clearTimeout(deadline)
  active?.terminate()
  active = null
  for (const button of controls) button.disabled = false
  stop.disabled = true
  output.textContent = text
}

form.addEventListener('submit', event => {
  event.preventDefault()
  if (active) return
  const command = event.submitter?.value ?? 'run'
  try {
    active = new Worker(new URL('./blood-worker.mjs', import.meta.url), {type: 'module'})
  } catch {
    finish('No se pudo abrir el intérprete web en este navegador.')
    return
  }
  for (const button of controls) button.disabled = true
  stop.disabled = false
  output.textContent = 'Procesando…'
  active.onmessage = ({data}) => finish(data.text)
  active.onerror = () => finish('No se pudo cargar el intérprete web. Recarga la página para volver a probar.')
  deadline = setTimeout(() => finish('Se agotó el tiempo de ejecución.'), 3000)
  active.postMessage({source: editor.value, command})
})

stop.addEventListener('click', () => finish('Ejecución detenida.'))

function loadMemoryExample() {
  editor.value = document.querySelector('#blood-memory-example').content.textContent.trim()
  editor.focus()
}

document.querySelector('#blood-load-memory').addEventListener('click', () => {
  if (active) finish('Ejecución detenida.')
  loadMemoryExample()
  output.textContent = 'Reto cargado. Pulsa Ejecutar para probarlo.'
})

if (new URLSearchParams(location.search).get('ejercicio') === 'memoria') {
  loadMemoryExample()
}
