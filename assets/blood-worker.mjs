import {execute} from './blood-browser.mjs'

self.onmessage = ({data: {source, command}}) => {
  try {
    self.postMessage({text: execute(source, command)})
  } catch (error) {
    const message = error instanceof RangeError
      ? 'El programa contiene expresiones demasiado anidadas.'
      : (error.message ?? 'El intérprete detuvo el programa.')
    const partial = error.output?.trimEnd()
    self.postMessage({text: partial ? partial + '\n\n' + message : message})
  }
}
