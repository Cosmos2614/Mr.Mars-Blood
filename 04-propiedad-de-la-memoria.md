---
layout: curso
leccion: 4
title: Propiedad de la memoria en Blood
permalink: /04-propiedad-de-la-memoria.html
---

# Lección 4 · Propiedad de la memoria en Blood

**Objetivo.** Identificar quién posee un valor, cuándo se transfiere y cuándo una vista todavía lo necesita.

## Lectura guiada

> **Una vista presta acceso a un valor. El valor debe seguir vivo mientras uses esa vista.**

[Leer la referencia oficial de propiedad y préstamos](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/references/language.md#values-and-ownership-zero-rc)

## Propiedad, movimiento y préstamo

- **Propiedad.** El propietario controla la vida del valor. Blood usa reglas de propiedad y préstamos para gestionar la memoria sin un recolector de basura.
- **Movimiento (`move`).** Transfiere el valor. Después, el nombre original ya no se puede usar como si siguiera siendo su propietario.
- **Préstamo (`view`).** Una vista permite consultar un valor sin transferirlo ni copiarlo. El compilador comprueba que la vista no sobreviva al valor. Mientras una vista siga en uso, también puede impedir que se mueva o modifique el valor que está consultando.

## Las mismas preguntas en otros lenguajes

| Lenguaje | Qué conviene mirar |
| --- | --- |
| Blood | El compilador comprueba que una vista siga siendo válida. Un `move` puede ser rechazado si la vista todavía se usa. |
| Rust | La propiedad, los préstamos y la vida útil se comprueban al compilar. Su sintaxis y sus reglas concretas son propias de Rust. |
| C | Si reservas memoria con `malloc`, debes decidir quién la libera con `free` y garantizar que ningún puntero la use después. |
| C++ | Los objetos y los punteros inteligentes pueden gestionar la liberación automáticamente. Una referencia prestada sigue dependiendo de que el objeto exista. |
| Python | Dos nombres pueden referirse a la misma lista. Cambiarla a través de uno afecta lo que se ve desde el otro; la gestión de la memoria la realiza la implementación. |

**Ejercicio en papel.** Una lista contiene `sol`, `órbita` y `marte`. Una función guarda una referencia a la palabra elegida. Decide qué cambia si (1) la lista sigue viva, (2) desaparece la última referencia que mantiene vivos sus datos, o (3) la función devuelve una copia independiente. En C, una referencia a memoria ya liberada sería inválida. En Blood o Rust, el compilador puede rechazar esa situación. En Python, una referencia directa a la cadena conserva la cadena aunque se elimine la lista.

## Ejemplo · Elegir la cadena más larga

La documentación de Blood muestra esta función. Devuelve una vista de la cadena elegida:

```blood
fn longer(x: str, y: str) -> view str {
    if x.len() >= y.len() { x } else { y }
}
```

Con `longer("orbit", "sun")`, la vista se refiere a `"orbit"`. La función puede devolver una de sus entradas sin crear otra cadena.

## Ejemplo completo en la terminal

La función `ver` devuelve una vista de su argumento. Al crear `copia` con `.to_owned()`, obtienes un texto independiente que sigue disponible después de mover `original`. Puedes comparar el resultado con una versión que guarda directamente la vista.

```blood
{% include ejemplos/propiedad.blood %}
```

[Abrir este ejemplo en la terminal](terminal.html?ejercicio=propiedad). Con **Ejecutar** debe aparecer `5`. Pulsa **Probar** para verificar las pruebas del ejemplo.

**Prueba un cambio.** Cambia `let copia = vista.to_owned()` por `let copia = vista`. El intérprete señalará que la nueva vista sigue dependiendo de `original`.

## Reto · Pronostica el error

[Abrir el reto en la terminal web](terminal.html?ejercicio=memoria). El ejemplo se abre con el movimiento comentado para que puedas probar primero la versión válida.

El ejemplo de la terminal usa estos mismos pasos con nombres en español:

```blood
let name = "orbit"
let best = longer(name, "sun")
let _ = move name
assert best.len() == 5
```

1. Pulsa **Ejecutar** con el movimiento comentado. El ejemplo devuelve `5`.
2. Descomenta `let _ = move nombre`. Antes de ejecutar otra vez, señala la línea del movimiento y la que usa la vista. Comprueba el diagnóstico.
3. Comenta el movimiento de nuevo, cambia `"sun"` por `"planeta"` y pulsa **Ejecutar**. El resultado pasa a `7`. Actualiza la expectativa y pulsa **Probar**.

<details>
<summary>Ver explicación</summary>

En el primer caso, `best` todavía consulta `name` en la aserción. El movimiento anterior se rechaza porque esa vista sigue en uso. Al quitar el movimiento, `name` permanece disponible. En el tercer caso la vista apunta a la segunda cadena, que tiene siete caracteres ASCII.

</details>

### Practica tres desenlaces

| Cambio | Qué observar |
| --- | --- |
| Lee `vista.len()`, guarda la longitud y mueve el dueño después. | La longitud también es un valor y puede usarse después del movimiento. |
| Mueve el dueño antes de leer la vista. | El diagnóstico relaciona las dos líneas. |
| Obtén `vista.to_owned()` antes de mover el dueño. | La segunda cadena tiene su propio valor y sigue disponible. |

La terminal comprueba los préstamos al ejecutar los caminos del ejercicio. El compilador oficial también analiza caminos que no se ejecutan en una prueba concreta. [Documentación oficial de Blood](https://blood-lang.org/#borrowing)
