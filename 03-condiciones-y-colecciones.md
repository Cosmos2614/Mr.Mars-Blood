---
layout: curso
leccion: 3
title: Condiciones y colecciones
permalink: /03-condiciones-y-colecciones.html
---

# Condiciones y colecciones

## Lectura guiada

> **Una condición decide qué rama seguir. Un bucle visita cada elemento de la colección.**

Resumen en español de la referencia oficial de Blood 0.0.28. [Abrir la sección oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/references/language.md#control-flow) · [Ver el ejemplo oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/examples/smoke.blood)

## Explicación

El ejemplo `biggest_or` comienza con un valor de referencia en `best`. Cada vez que encuentra un valor mayor, actualiza `best`. El parámetro `d` actúa como un mínimo para el resultado en todas las entradas.

## Ejemplo completo en la terminal

Un rango es una secuencia de números. Aquí `1..=limite` incluye el límite. Por cada número, `% 2` calcula el resto al dividir entre dos. Si el resto vale cero, el número es par y se suma a `total`. Este ejemplo usa rangos, que son ejecutables en la terminal web.

```blood
{% include ejemplos/rangos.blood %}
```

[Abrir este ejemplo en la terminal](terminal.html?ejercicio=rangos). Con **Ejecutar** debe aparecer `12`. Pulsa **Probar** para verificar las pruebas del ejemplo.

**Prueba un cambio.** Cambia `sumar_pares(6)` por `sumar_pares(5)` dentro de `main`. La prueba con seis sigue siendo válida. Predice qué números se sumarán y confirma que se obtiene `6`.

## Elige entre tres opciones con `else if`

Blood evalúa las condiciones de arriba abajo y ejecuta la primera rama que encaja. Copia este programa en la [terminal web](terminal.html?ejercicio=rangos) y prueba con `0`, `2` y `3`. El valor `0` cumple dos comparaciones, pero la primera rama tiene prioridad.

```blood
namespace clasificar

fn etiqueta(n: u64) -> str {
    if n == 0 { "cero" }
    else if n < 3 { "menor que tres" }
    else { "tres o más" }
}

pub fn main() {
    dbg(etiqueta(2))
}

test "cero tiene su propia rama" {
    assert etiqueta(0) == "cero"
}
```

## Práctica

Sigue a mano el valor de `best` con los datos `[2, 5, 3]` y `d = 0`. Repite con una colección vacía y con `d = 7`. Después explica cómo cambiaría el algoritmo si solo quisieras usar el valor de reserva cuando la colección está vacía.

<details>
<summary>Ver solución razonada</summary>

El primer recorrido da 2, 5 y 5. Con una colección vacía devuelve 0. Con `d = 7` devuelve 7. Para reservar `d` solo para el caso vacío, empieza la comparación con el primer elemento cuando exista.

</details>

[Volver al temario](./#temario)
