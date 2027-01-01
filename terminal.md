---
layout: curso
title: Terminal de Blood
permalink: /terminal.html
---

# Terminal de Blood

Elige un ejemplo, cambia el código y pulsa **Ejecutar**. El programa y su salida se procesan en tu navegador.

<form id="blood-terminal" class="blood-terminal">
  <div class="terminal-actions terminal-examples">
    <label for="blood-example">Ejemplo</label>
    <select id="blood-example">
      {% for leccion in site.data.lecciones %}
      <option value="{{ leccion.ejemplo }}">{{ leccion.titulo }}</option>
      {% endfor %}
      <option value="memoria">Reto de préstamos</option>
    </select>
    <button type="button" id="blood-reset">Restablecer ejemplo</button>
  </div>
  <label for="blood-source">Código Blood</label>
  {% capture saludo %}{% include ejemplos/saludo.blood %}{% endcapture %}
  <textarea id="blood-source" spellcheck="false" autocapitalize="off" autocomplete="off" maxlength="12000" aria-describedby="blood-draft-help" rows="15">{{ saludo | escape }}</textarea>
  <p id="blood-draft-help">Tus cambios se guardan en este navegador para cada ejemplo.</p>
  <div class="terminal-actions">
    <button type="submit" name="command" value="run">Ejecutar</button>
    <button type="submit" name="command" value="test">Probar</button>
    <button type="submit" name="command" value="check">Revisar sintaxis</button>
    <button id="blood-stop" type="button" disabled>Detener</button>
  </div>
  <h2>Salida</h2>
  <pre id="blood-output" role="status" tabindex="0">Pulsa Ejecutar para ver el resultado.</pre>
</form>
<noscript><p>Activa JavaScript para usar la terminal web.</p></noscript>

## Reto de propiedad y préstamos

Elige **Reto de préstamos** y ejecuta el ejemplo. Quita el comentario de la línea `let _ = move nombre` y vuelve a pulsar **Ejecutar**. El intérprete te indica la línea donde intentas leer la vista y dónde se movió su propietario. Luego prueba a colocar el movimiento después de la última lectura.

{% for leccion in site.data.lecciones %}
{% assign archivo = leccion.ejemplo | prepend: 'ejemplos/' | append: '.blood' %}
{% capture codigo %}{% include {{ archivo }} %}{% endcapture %}
<template data-example="{{ leccion.ejemplo }}">{{ codigo | escape }}</template>
{% endfor %}
{% capture memoria %}{% include ejemplos/memoria.blood %}{% endcapture %}
<template data-example="memoria">{{ memoria | escape }}</template>


[¿Ves un error? Consulta la guía de depuración](depurar.html).

## Qué puedes practicar

El intérprete web cubre un **subconjunto de Blood** para ejercicios iniciales: funciones, variables, `u64`, `bool`, `str`, condiciones `if`, bucles `for` sobre rangos, salida con `std.sys.Stdio.write_out` y pruebas con `test` y `assert`. Usa `$nombre` para interpolar una variable en una cadena.

También puedes practicar la propiedad de cadenas con `move`, retornos `view str`, `.clone()` y `.to_owned()`. **Ejecutar** y **Probar** comprueban los préstamos en el camino que sigue el programa. **Revisar sintaxis** solo analiza cómo está escrito. El [compilador oficial](https://github.com/anomalyco/blood/tree/v0.0.28#readme) hace un análisis estático más completo.

<script src="{{ '/assets/terminal-web.mjs' | relative_url }}" type="module"></script>
