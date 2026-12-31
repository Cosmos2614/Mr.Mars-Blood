const installButton = document.querySelector('#install-app')
const instructions = document.querySelector('#install-app-help')
const offlineStatus = document.querySelector('#offline-status')
const installedView = matchMedia('(display-mode: standalone)')
let installPrompt
let installed = false

function showInstructions(open) {
  instructions.hidden = !open
  installButton.setAttribute('aria-expanded', String(open))
}

function updateButton() {
  installButton.hidden = installed || installedView.matches || navigator.standalone === true
  if (installButton.hidden) showInstructions(false)
}

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault()
  installPrompt = event
})

window.addEventListener('appinstalled', () => {
  installPrompt = null
  installed = true
  updateButton()
})

installedView.addEventListener?.('change', updateButton)
updateButton()

installButton.addEventListener('click', async () => {
  if (!installPrompt) {
    showInstructions(instructions.hidden)
    return
  }
  const prompt = installPrompt
  installPrompt = null
  try {
    await prompt.prompt()
    await prompt.userChoice
  } catch {
    showInstructions(true)
  }
})

if ('serviceWorker' in navigator) {
  const script = document.currentScript.src
  navigator.serviceWorker.register(new URL('../sw.js', script))
    .then(() => navigator.serviceWorker.ready)
    .then(() => {
      offlineStatus.textContent = 'El curso y la terminal ya están disponibles sin conexión.'
    })
    .catch(() => {
      offlineStatus.textContent = 'No se pudo preparar el modo sin conexión. Recarga la página para volver a probar.'
    })
} else {
  offlineStatus.textContent = 'Este navegador no ofrece el modo sin conexión.'
}
