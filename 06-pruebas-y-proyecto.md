---
layout: curso
leccion: 6
title: Pruebas y proyecto final
permalink: /06-pruebas-y-proyecto.html
---

# Pruebas y proyecto final

## Lectura guiada

> **Una prueba convierte una decisión del programa en un resultado esperado que puedes comprobar.**

Resumen en español de la referencia oficial de Blood 0.0.28. [Abrir la sección oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/references/language.md#tests) · [Ver el ejemplo oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/examples/hello.blood)

## Explicación

El bloque `test "greets"` comprueba con `assert` el texto que devuelve la función. Puedes aplicar el mismo patrón a un analizador de palabras, separando la selección de la palabra de su impresión.

## Ejemplo completo en la terminal

Empieza con dos entradas. Una cadena vacía representa la ausencia de palabra. Si ambas están vacías, devuelve el mensaje «Sin palabras». Si miden lo mismo, el operador `>=` conserva la primera. Usamos palabras ASCII para que la longitud en bytes coincida con el número de caracteres.

```blood
namespace palabras

fn elegir(primera: str, segunda: str) -> str {
    if primera.len() == 0 && segunda.len() == 0 {
        "Sin palabras"
    } else {
        if primera.len() >= segunda.len() {
            primera.clone()
        } else {
            segunda.clone()
        }
    }
}

pub fn main() {
    dbg(elegir("sol", "marte"))
}

test "elige la más larga" {
    assert elegir("sol", "marte") == "marte"
}

test "conserva la primera en empate" {
    assert elegir("sol", "luz") == "sol"
}

test "detecta entradas vacías" {
    assert elegir("", "") == "Sin palabras"
}
```

Copia el bloque completo en la [terminal web](terminal.html). Con **Ejecutar** debe aparecer `marte`. Pulsa **Probar** para verificar las pruebas del ejemplo.

**Prueba un cambio.** Añade una prueba en la que solo la primera palabra esté vacía. Cuando pases al compilador oficial, amplía el programa a una colección y conserva estas reglas.

## Practica

Diseña la función que elige la palabra más larga. Define empates a favor de la primera y devuelve un resultado vacío si no hay entradas. Escribe una prueba por caso y explica si devolverás una vista o un valor propio. Para simplificar las primeras pruebas, usa palabras ASCII.

<details>
<summary>Ver solución razonada</summary>

Casos de prueba: `sol, marte, luz` → `marte`; `sol, luz` → `sol`; lista vacía → sin palabra. Una vista sirve si la colección sigue disponible mientras muestras el resultado. Un valor propio sirve si lo usarás después de que termine la vida de la colección.

</details>

[Volver al temario](./#temario)
