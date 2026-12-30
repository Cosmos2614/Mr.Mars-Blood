---
layout: curso
title: Terminal de Blood
permalink: /terminal.html
---

# Terminal de Blood

Escribe código y ejecútalo aquí. Prueba a cambiar «Marte» por tu nombre y pulsa **Ejecutar**. El programa y su salida se procesan en tu navegador.

<form id="blood-terminal" class="blood-terminal">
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

## Qué puedes practicar

El intérprete web cubre un **subconjunto de Blood** para ejercicios iniciales: funciones, variables, `u64`, `bool`, `str`, condiciones `if`, bucles `for` sobre rangos, salida con `std.sys.Stdio.write_out` y pruebas con `test` y `assert`. Usa `$nombre` para interpolar una variable en una cadena.

**Revisar sintaxis** comprueba que el editor reconoce el código. Para compilar con Blood oficial, comprobar propiedad y préstamos o usar el resto del lenguaje, está disponible la [guía de instalación de Blood](https://github.com/anomalyco/blood/tree/v0.0.28#readme).

<script src="{{ '/assets/terminal-web.mjs' | relative_url }}" type="module"></script>
