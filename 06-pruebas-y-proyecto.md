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
{% include ejemplos/proyecto.blood %}
```

[Abrir este ejemplo en la terminal](terminal.html?ejercicio=proyecto). Con **Ejecutar** debe aparecer `marte`. Pulsa **Probar** para verificar las pruebas del ejemplo.

**Prueba un cambio.** Añade una prueba en la que solo la primera palabra esté vacía. Cuando pases al compilador oficial, amplía el programa a una colección y conserva estas reglas.

## Completa el proyecto en tres pasos

1. Ejecuta las pruebas tal como están. Comprueba qué caso cubre cada una.
2. Añade el caso de la primera entrada vacía. Luego cambia `>=` por `>` deliberadamente y observa qué prueba falla. Vuelve a dejar la regla de empate como estaba.
3. Explica qué parte habría que cambiar para aceptar una lista y qué pruebas convendría mantener. Para manejar listas con la biblioteca estándar, pasa al compilador oficial.

## Práctica

Diseña la función que elige la palabra más larga. Define empates a favor de la primera y devuelve un resultado vacío si no hay entradas. Escribe una prueba por caso y explica si devolverás una vista o un valor propio. Para simplificar las primeras pruebas, usa palabras ASCII.

<details>
<summary>Ver solución razonada</summary>

Casos de prueba: `sol, marte, luz` → `marte`; `sol, luz` → `sol`; lista vacía → sin palabra. Una vista sirve si la colección sigue disponible mientras muestras el resultado. Un valor propio sirve si lo usarás después de que termine la vida de la colección.

</details>

[Volver al temario](./#temario)
