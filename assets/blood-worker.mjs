import {execute} from './blood-browser.mjs'

self.onmessage = ({data: {source, command}}) => {
  try {
    self.postMessage({text: execute(source, command)})
  } catch (error) {
    self.postMessage({text: error.message ?? 'El intérprete detuvo el programa.'})
  }
}
