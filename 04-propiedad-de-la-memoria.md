---
layout: curso
title: Propiedad de la memoria en Blood
permalink: /04-propiedad-de-la-memoria.html
---

# Lección 4 · Propiedad de la memoria en Blood

**Objetivo.** Identificar quién posee un valor, cuándo se transfiere y cuándo una vista todavía lo necesita.

## Propiedad, movimiento y préstamo

- **Propiedad.** El propietario controla la vida del valor. Blood usa reglas de propiedad y préstamos para gestionar la memoria sin un recolector de basura.
- **Movimiento (`move`).** Transfiere el valor. Después, el nombre original ya no se puede usar como si siguiera siendo su propietario.
- **Préstamo (`view`).** Una vista permite consultar un valor sin transferirlo ni copiarlo. El compilador comprueba que la vista no sobreviva al valor. Mientras una vista siga en uso, también puede impedir que se mueva o modifique el valor que está consultando.

## Ejemplo · Elegir la cadena más larga

La documentación de Blood muestra esta función. Devuelve una vista de la cadena elegida:

```blood
fn longer(x: str, y: str) -> view str {
    if x.len() >= y.len() { x } else { y }
}
```

Con `longer("orbit", "sun")`, la vista se refiere a `"orbit"`. La función puede devolver una de sus entradas sin crear otra cadena.

## Reto · Pronostica el error

Coloca la función en el proyecto de la primera lección y prueba este fragmento dentro de una función:

```blood
let name = "orbit"
let best = longer(name, "sun")
let _ = move name
assert best.len() == 5
```

1. Antes de ejecutar `blood check`, señala qué línea intenta mover el valor y cuál todavía necesita la vista.
2. Quita la línea del movimiento y vuelve a comprobar el proyecto.
3. Cambia la segunda cadena por `"planeta"` y ajusta la longitud esperada. Explica qué entrada presta ahora el valor.

<details>
<summary>Ver explicación</summary>

En el primer caso, `best` todavía consulta `name` en la aserción. El movimiento anterior se rechaza porque esa vista sigue en uso. Al quitar el movimiento, `name` permanece disponible. En el tercer caso la vista apunta a la segunda cadena, que tiene siete caracteres ASCII.

</details>

Ejemplo contrastado con la sección oficial de préstamos. La práctica no se compiló localmente. [Documentación oficial de Blood](https://blood-lang.org/#borrowing)
