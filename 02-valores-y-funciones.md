---
layout: curso
leccion: 2
title: Valores, tipos y funciones
permalink: /02-valores-y-funciones.html
---

# Valores, tipos y funciones

## Lectura guiada

> **El tipo de un parámetro describe qué dato recibe la función. El tipo de retorno describe qué devuelve.**

Resumen en español de la referencia oficial de Blood 0.0.28. [Abrir la sección oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/references/language.md#types) · [Ver el ejemplo oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/examples/hello.blood)

## Explicación

En el ejemplo oficial, `greet(name: str) -> str` recibe un texto y devuelve un saludo. La expresión final `"hello, $name"` construye ese resultado. La función deja que otra parte del programa decida si lo muestra.

## Ejemplo completo en la terminal

La función recibe un número entero sin signo (`u64`) y devuelve otro del mismo tipo. Dentro de `main`, `let puntos` guarda el resultado para reutilizarlo. Cambia el argumento de `doblar` y observa que puede producir un resultado distinto sin cambiar cómo se calcula.

```blood
namespace valores

fn doblar(cantidad: u64) -> u64 {
    cantidad * 2
}

pub fn main() {
    let puntos = doblar(6)
    dbg(puntos)
}

test "dobla seis" {
    assert doblar(6) == 12
}
```

Copia el bloque completo en la [terminal web](terminal.html). Con **Ejecutar** debe aparecer `12`. Pulsa **Probar** para verificar las pruebas del ejemplo.

**Prueba un cambio.** Cambia `6` por `0` en la llamada de `main`. El valor que muestra debe ser `0`. La prueba de `doblar(6)` debe seguir pasando porque es una llamada distinta.

## Practica

Antes de ejecutar nada, predice qué devuelve `greet("Marte")`. Luego modifica una copia de la función para que el saludo empiece por «Hola». Añade una prueba para quien recibe un nombre vacío.

<details>
<summary>Ver solución razonada</summary>

El original devuelve `hello, Marte`. Para el nombre vacío, decide si quieres devolver `Hola, ` o un saludo sin coma y escribe esa decisión como prueba. El resultado construido es distinto de prestar una vista del nombre.

</details>

[Volver al temario](./#temario)
