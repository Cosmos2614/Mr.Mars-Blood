---
layout: curso
title: Terminal de práctica
permalink: /terminal.html
---

# Terminal de Blood

Practica la secuencia de comandos y lee qué ocurre cuando intentas mover un valor que todavía tiene una vista.

**Modo guiado.** Esta página simula los resultados de tres casos fijos. Para compilar código propio, usa Blood en la terminal de tu equipo.

<div class="blood-terminal">
  <label for="scenario">Ejercicio</label>
  <select id="scenario">
    <option value="hello">Primer proyecto</option>
    <option value="borrow">Vista válida</option>
    <option value="move">Movimiento con una vista activa</option>
  </select>
  <p id="challenge"></p>
  <pre aria-label="Código del ejercicio"><code id="sample"></code></pre>
  <form id="command-form">
    <label for="command">Comando de Blood</label>
    <div class="terminal-input">
      <input id="command" type="text" placeholder="blood check" spellcheck="false" autocapitalize="off" autocomplete="off" required>
      <button type="submit">Enviar</button>
    </div>
  </form>
  <div class="terminal-actions">
    <button type="button" data-command="blood check">Comprobar</button>
    <button type="button" data-command="blood test">Probar</button>
    <button type="button" data-command="blood run">Ejecutar</button>
    <button type="button" data-command="clear">Limpiar</button>
  </div>
  <pre id="terminal-output" role="log" tabindex="0" aria-label="Salida simulada"></pre>
</div>

## Ejecutar Blood en tu equipo

Instala **Blood 0.0.28** con la guía y abre una terminal. Después crea un proyecto nuevo:

```sh
blood --version
blood new hola
cd hola
blood check
blood test
blood run
```

Para practicar con memoria, abre la lección de propiedad, añade su función de ejemplo al proyecto y prueba el reto con `blood check`. El diagnóstico real puede variar según la versión.

[Instalación oficial](https://github.com/anomalyco/blood/tree/v0.0.28#readme) · [Lección de propiedad y préstamos](04-propiedad-de-la-memoria.html)

<script src="{{ '/assets/terminal.js' | relative_url }}" defer></script>
