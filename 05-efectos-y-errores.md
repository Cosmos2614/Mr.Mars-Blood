---
layout: curso
title: Efectos tipados y errores
permalink: /05-efectos-y-errores.html
---

# Efectos tipados y errores

## Lectura guiada

> **`needs` declara los servicios que una función requiere. `fails` declara los errores que puede propagar.**

Resumen en español de la referencia oficial de Blood 0.0.28. [Abrir la sección oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/references/language.md#services) · [Ver el ejemplo oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/examples/hello.blood)

## Explicación

En el ejemplo oficial, `main` requiere `std.sys.Stdio` para escribir y puede propagar `std.sys.IoError`. El signo `?` propaga el fallo de la escritura al llamador. `greet` solo construye el texto.

## Practica

Señala qué función puedes probar comparando dos cadenas y qué llamada puede fallar al escribir en la terminal. Después revisa cómo declara un fallo el ejemplo `at`.

<details>
<summary>Ver solución razonada</summary>

Puedes probar `greet` comparando el texto devuelto. `std.sys.Stdio.write_out` puede fallar. En `at`, `fails { NotFound }` declara el fallo que propaga `v.get(i)?`.

</details>

[Volver al temario](./#temario)
