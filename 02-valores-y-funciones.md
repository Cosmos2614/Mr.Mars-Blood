---
layout: curso
title: Valores, tipos y funciones
permalink: /02-valores-y-funciones.html
---

# Valores, tipos y funciones

## Lectura guiada

> **El tipo de un parámetro describe qué dato recibe la función. El tipo de retorno describe qué devuelve.**

Resumen en español de la referencia oficial de Blood 0.0.28. [Abrir la sección oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/references/language.md#types) · [Ver el ejemplo oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/examples/hello.blood)

## Explicación

En el ejemplo oficial, `greet(name: str) -> str` recibe un texto y devuelve un saludo. La expresión final `"hello, $name"` construye ese resultado. La función deja que otra parte del programa decida si lo muestra.

## Practica

Antes de ejecutar nada, predice qué devuelve `greet("Marte")`. Luego modifica una copia de la función para que el saludo empiece por «Hola». Añade una prueba para quien recibe un nombre vacío.

<details>
<summary>Ver solución razonada</summary>

El original devuelve `hello, Marte`. Para el nombre vacío, decide si quieres devolver `Hola, ` o un saludo sin coma y escribe esa decisión como prueba. El resultado construido es distinto de prestar una vista del nombre.

</details>

[Volver al temario](./#temario)
