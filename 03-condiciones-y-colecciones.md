---
layout: curso
title: Condiciones y colecciones
permalink: /03-condiciones-y-colecciones.html
---

# Condiciones y colecciones

## Lectura guiada

> **Una condición decide qué rama seguir. Un bucle visita cada elemento de la colección.**

Resumen en español de la referencia oficial de Blood 0.0.28. [Abrir la sección oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/references/language.md#control-flow) · [Ver el ejemplo oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/examples/smoke.blood)

## Explicación

El ejemplo `biggest_or` comienza con un valor de referencia en `best`. Cada vez que encuentra un valor mayor, actualiza `best`. El parámetro `d` actúa como un mínimo para el resultado en todas las entradas.

## Practica

Sigue a mano el valor de `best` con los datos `[2, 5, 3]` y `d = 0`. Repite con una colección vacía y con `d = 7`. Después explica cómo cambiaría el algoritmo si solo quisieras usar el valor de reserva cuando la colección está vacía.

<details>
<summary>Ver solución razonada</summary>

El primer recorrido da 2, 5 y 5. Con una colección vacía devuelve 0. Con `d = 7` devuelve 7. Para reservar `d` solo para el caso vacío, empieza la comparación con el primer elemento cuando exista.

</details>

[Volver al temario](./#temario)
