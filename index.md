---
layout: curso
title: Blood desde cero
permalink: /
---

# Blood desde cero · Mr.Mars

Curso independiente de iniciación a Blood. Usaremos la versión **0.0.28** como referencia. El proyecto está en prealfa y las interfaces pueden cambiar entre versiones.

## Gestión de memoria

**La gestión de memoria es el eje del curso.** Desde el primer programa aprenderás a distinguir un valor de una referencia, a reconocer quién puede modificarlo y a decidir cuánto tiempo debe seguir disponible. Estas preguntas también aparecen en Rust, C, C++ y Python, aunque cada lenguaje las resuelve de forma distinta.

[Estudiar propiedad, movimientos y préstamos](04-propiedad-de-la-memoria.html)

## Temario

Cada lección enlaza a una lectura oficial, destaca la idea que necesitas para el ejercicio y ofrece una solución razonada en español.

1. **[Primer programa](#primer-programa).** Crear el proyecto y usar `blood check`, `blood run` y `blood test`.
2. **[Valores, tipos y funciones](02-valores-y-funciones.html).** Distinguir entre copiar un valor, transferirlo y consultarlo temporalmente.
3. **[Condiciones y colecciones](03-condiciones-y-colecciones.html).** Recorrer una lista sin perder de vista quién posee sus datos y cuándo termina una consulta.
4. **[Propiedad y préstamos](04-propiedad-de-la-memoria.html).** Practicar con `move` y `view`, entender la vida útil de los valores e interpretar un error del compilador.
5. **[Efectos tipados y errores](05-efectos-y-errores.html).** Distinguir la lógica que analiza datos de la entrada y salida que los obtiene o muestra.
6. **[Pruebas y proyecto final](06-pruebas-y-proyecto.html).** Construir un analizador de palabras por terminal y comprobar los casos normales y límite.

## Proyecto · Analizador de palabras

Empieza con una función que compara dos palabras. Amplíala para recorrer una lista y elegir la más larga. Define que gana la primera en caso de empate y que una lista vacía se informa como «Sin palabras». Separa la función de la salida por terminal para poder probarla por sí sola.

**Pregunta de memoria.** Si el resultado es una vista de una palabra, ¿qué dato debe seguir disponible hasta que termines de mostrarla? Si necesitas conservar el resultado independientemente de la lista, explica por qué elegirías un resultado propio.

## Lección 1 · Tu primer proyecto
{: #primer-programa}

[Practicar primer programa en la terminal guiada](terminal.html)

> **Secuencia de lectura:** crea el proyecto, comprueba los errores y luego ejecútalo para observar su salida.

[Guía oficial de instalación y primeros pasos](https://github.com/anomalyco/blood/tree/v0.0.28#readme) · [Ejemplo oficial de saludo](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/examples/hello.blood)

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
