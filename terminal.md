---
layout: curso
title: Terminal de Blood
permalink: /terminal.html
---

# Terminal de Blood

Escribe código y ejecútalo aquí. Prueba a cambiar «Marte» por tu nombre y pulsa **Ejecutar**. El programa y su salida se procesan en tu navegador.

<form id="blood-terminal" class="blood-terminal">
  <div class="terminal-actions">
    <button type="button" id="blood-load-memory">Cargar reto de préstamos</button>
  </div>
  <label for="blood-source">Código Blood</label>
  <textarea id="blood-source" spellcheck="false" autocapitalize="off" autocomplete="off" maxlength="12000" rows="15">namespace hola

fn saludo(nombre: str) -&gt; str {
    "Hola, $nombre"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let texto = saludo("Marte")
    std.sys.Stdio.write_out("$texto\n")?
}

test "saluda" {
    assert saludo("Blood") == "Hola, Blood"
}
</textarea>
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

Pulsa **Cargar reto de préstamos** y prueba el ejemplo. Quita el comentario de la línea `let _ = move nombre` y vuelve a pulsar **Ejecutar**. El intérprete te indica la línea donde intentas leer la vista y dónde se movió su propietario. Luego prueba a colocar el movimiento después de la última lectura.

<template id="blood-memory-example">namespace memoria

fn mas_larga(x: str, y: str) -&gt; view str {
    if x.len() &gt;= y.len() { x } else { y }
}

fn longitud() -&gt; u64 {
    let nombre = "orbit"
    let vista = mas_larga(nombre, "sun")
    // let _ = move nombre
    vista.len()
}

pub fn main() {
    dbg(longitud())
}

test "la vista mide cinco bytes" {
    assert longitud() == 5
}
</template>

## Qué puedes practicar

El intérprete web cubre un **subconjunto de Blood** para ejercicios iniciales: funciones, variables, `u64`, `bool`, `str`, condiciones `if`, bucles `for` sobre rangos, salida con `std.sys.Stdio.write_out` y pruebas con `test` y `assert`. Usa `$nombre` para interpolar una variable en una cadena.

También puedes practicar la propiedad de cadenas con `move`, retornos `view str`, `.clone()` y `.to_owned()`. **Ejecutar** y **Probar** comprueban los préstamos en el camino que sigue el programa. **Revisar sintaxis** solo analiza cómo está escrito. El [compilador oficial](https://github.com/anomalyco/blood/tree/v0.0.28#readme) hace un análisis estático más completo.

<script src="{{ '/assets/terminal-web.mjs' | relative_url }}" type="module"></script>
