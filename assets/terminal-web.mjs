const form = document.querySelector('#blood-terminal')
const editor = document.querySelector('#blood-source')
const output = document.querySelector('#blood-output')
const stop = document.querySelector('#blood-stop')
const selection = document.querySelector('#blood-example')
const draftHelp = document.querySelector('#blood-draft-help')
const controls = form.querySelectorAll('button[type="submit"]')
const examples = new Map([...document.querySelectorAll('template[data-example]')].map(template => [
  template.dataset.example, template.content.textContent.trimEnd()
]))
const drafts = new Map()
const draftKey = 'mr-mars-blood-draft:'
let example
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
  let worker
  try {
    worker = new Worker(new URL('./blood-worker.mjs', import.meta.url), {type: 'module'})
  } catch {
    finish('No se pudo abrir el intérprete web en este navegador.')
    return
  }
  active = worker
  for (const button of controls) button.disabled = true
  stop.disabled = false
  output.textContent = 'Procesando…'
  worker.onmessage = ({data}) => {
    if (worker === active) finish(data.text)
  }
  worker.onerror = () => {
    if (worker === active) finish('No se pudo cargar el intérprete web. Recarga la página para volver a probar.')
  }
  deadline = setTimeout(() => {
    if (worker === active) finish('Se agotó el tiempo de ejecución.')
  }, 5000)
  worker.postMessage({source: editor.value, command})
})

stop.addEventListener('click', () => finish('Ejecución detenida.'))

function storageUnavailable() {
  draftHelp.textContent = 'Los cambios se conservan hasta que cierres o recargues esta página. El navegador ha bloqueado el guardado.'
}

function saveDraft() {
  const draft = editor.value
  try {
    if (draft === examples.get(example)) localStorage.removeItem(draftKey + example)
    else localStorage.setItem(draftKey + example, draft)
    drafts.delete(example)
  } catch {
    drafts.set(example, draft)
    storageUnavailable()
  }
}

function openExample(id) {
  example = examples.has(id) ? id : 'saludo'
  selection.value = example
  let draft = drafts.get(example)
  if (draft === undefined) {
    try { draft = localStorage.getItem(draftKey + example) } catch { storageUnavailable() }
  }
  editor.value = draft ?? examples.get(example)
  finish('Pulsa Ejecutar para ver el resultado.')
}

editor.addEventListener('input', saveDraft)
selection.addEventListener('change', () => {
  openExample(selection.value)
  const url = new URL(location.href)
  url.searchParams.set('ejercicio', example)
  history.replaceState(null, '', url.href)
})
document.querySelector('#blood-reset').addEventListener('click', () => {
  const original = examples.get(example)
  if (editor.value !== original && !window.confirm('¿Restablecer este ejemplo y descartar tu borrador?')) return
  editor.value = original
  saveDraft()
  finish('Ejemplo restablecido.')
  editor.focus()
})

openExample(new URLSearchParams(location.search).get('ejercicio'))
