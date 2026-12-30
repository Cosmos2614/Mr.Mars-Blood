---
layout: curso
title: Terminal de Blood
permalink: /terminal.html
---

# Terminal de Blood

Ejecuta `blood check`, `blood test`, `blood build` y `blood run` con el compilador oficial instalado en tu equipo. La terminal muestra la salida y los diagnósticos reales, y permite que tu programa lea del teclado.

[Descargar la terminal de Mr.Mars Blood]({{ '/terminal-blood.py' | relative_url }}){: download="terminal-blood.py"}

## Abrir la terminal

1. Instala **Blood 0.0.28** con la guía oficial y asegúrate de que `blood --version` funciona.
2. Guarda el archivo `terminal-blood.py` de arriba junto a la carpeta de tu proyecto. Si todavía no tienes un proyecto, crea uno con `blood new hola`.
3. Desde el directorio donde guardaste el archivo, abre el lanzador con Python 3:

```sh
python3 terminal-blood.py hola
```

En Windows puedes usar `py -3 terminal-blood.py hola`. Si el archivo está dentro del propio proyecto, usa `python3 terminal-blood.py` sin poner la carpeta.

Cuando veas `blood>`, escribe `check`, `test` o `run` y pulsa Enter. Edita el código del proyecto en tu editor y vuelve a comprobarlo desde la misma terminal. Escribe `salir` para cerrarla.

GitHub Pages aloja la página y el archivo de descarga. El código de los ejercicios y el compilador se ejecutan localmente.

[Instalación oficial](https://github.com/anomalyco/blood/tree/v0.0.28#readme) · [Lección de propiedad y préstamos](04-propiedad-de-la-memoria.html)
