---
layout: curso
title: Blood desde cero
permalink: /
---

# Blood desde cero · Mr.Mars

Curso independiente de iniciación a Blood. Usaremos la versión **0.0.28** como referencia. El proyecto está en prealfa y las interfaces pueden cambiar entre versiones.

## Temario

1. Crear y ejecutar tu primer proyecto.
2. Trabajar con valores, tipos y funciones.
3. Tomar decisiones y recorrer colecciones.
4. [Propiedad de la memoria, movimientos y préstamos](04-propiedad-de-la-memoria.html).
5. Declarar los efectos de una función.
6. Escribir pruebas y construir una herramienta de terminal.

## Lección 1 · Tu primer proyecto

**Objetivo.** Crear un proyecto de ejemplo y distinguir entre comprobarlo, probarlo y ejecutarlo.

Instala Blood siguiendo las instrucciones de su repositorio oficial para tu sistema. Después abre una terminal y comprueba la versión:

```sh
blood --version
```

En una carpeta donde puedas crear archivos, ejecuta:

```sh
blood new hola
cd hola
blood check
blood test
blood run
```

- `blood new hola` crea el proyecto de ejemplo.
- `cd hola` entra en su carpeta.
- `blood check` comprueba el proyecto y muestra errores que debes corregir.
- `blood test` ejecuta sus pruebas.
- `blood run` ejecuta el programa para que puedas ver su salida.

### Reto

1. Ejecuta el ejemplo y anota qué aparece en la terminal.
2. Encuentra en el código generado el texto de ese mensaje. Cambia solo el texto entre las comillas por `Hola desde Blood`.
3. Ejecuta otra vez `blood check` y `blood run`. El mensaje visible debe ser **Hola desde Blood**.
4. Vuelve a ejecutar `blood test`. Si una prueba esperaba el texto anterior, lee qué esperaba y qué obtuvo antes de ajustar la prueba.

**Pista.** Si aparece «command not found» al ejecutar `blood`, revisa en la guía de instalación cómo añadir el directorio de Blood al `PATH`.

**Pregunta de repaso.** ¿Qué comando usarías para ver el mensaje y cuál para ejecutar las pruebas? Abre la respuesta después de probarlo.

<details>
<summary>Ver respuesta</summary>

`blood run` ejecuta el programa y muestra su salida. `blood test` ejecuta las pruebas del proyecto.

</details>

## Fuentes

- [Web oficial de Blood](https://blood-lang.org/)
- [Repositorio y guía de instalación](https://github.com/anomalyco/blood#readme)
- [Versión 0.0.28](https://github.com/anomalyco/blood/releases/tag/v0.0.28)
