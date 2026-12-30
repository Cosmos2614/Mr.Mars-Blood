const installButton = document.querySelector('#install-app')
const instructions = document.querySelector('#install-app-help')
const installedView = matchMedia('(display-mode: standalone)')
let installPrompt

function updateButton() {
  installButton.hidden = installedView.matches || navigator.standalone === true
  if (installButton.hidden) instructions.hidden = true
}

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault()
  installPrompt = event
})

window.addEventListener('appinstalled', () => {
  installPrompt = null
  instructions.hidden = true
  installButton.hidden = true
})

installedView.addEventListener('change', updateButton)
updateButton()

installButton.addEventListener('click', async () => {
  if (!installPrompt) {
    instructions.hidden = !instructions.hidden
    installButton.setAttribute('aria-expanded', String(!instructions.hidden))
    return
  }
  const prompt = installPrompt
  installPrompt = null
  try {
    await prompt.prompt()
    await prompt.userChoice
  } catch {
    instructions.hidden = false
    installButton.setAttribute('aria-expanded', 'true')
  }
})

if ('serviceWorker' in navigator) {
  const script = document.currentScript.src
  navigator.serviceWorker.register(new URL('../sw.js', script)).catch(error => {
    console.warn('Mr.Mars Blood: no se pudo preparar la aplicación sin conexión.', error)
  })
}
