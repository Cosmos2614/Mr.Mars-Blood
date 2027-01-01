---
layout: curso
title: Cómo depurar un ejercicio
permalink: /depurar.html
---

# Cómo depurar un ejercicio

Abre la [terminal del curso](terminal.html) y elige qué quieres comprobar. **Ejecutar** inicia `main`, **Probar** ejecuta los bloques `test` y **Revisar sintaxis** busca problemas al leer el código.

## Si falta cerrar un bloque

En `fn main() { dbg(2)` falta la llave `}`. El mensaje indica dónde empezó el bloque. Empieza por esa línea, cierra la llave y pulsa **Revisar sintaxis** otra vez.

## Si el resultado es distinto del esperado

Abre [Valores, tipos y funciones en la terminal](terminal.html?ejercicio=valores) y cambia `cantidad * 2` por `cantidad * 3`. Pulsa **Probar**. Verás que se obtuvo `18` y se esperaba `12`. Relee el objetivo de `doblar`: el nombre y la prueba indican que debes multiplicar por dos. Corrige el cálculo y vuelve a probar.

## Si se movió un valor que una vista todavía usa

Abre el [reto de préstamos](terminal.html?ejercicio=memoria), descomenta `let _ = move nombre` y ejecuta el programa. Localiza las dos líneas de código que menciona el diagnóstico: el movimiento del propietario y el uso de la vista. Guarda `vista.len()` antes de mover el texto si solo necesitas su longitud. Si necesitas el texto más adelante, crea una copia independiente con `.to_owned()`.

## Si no aparece ningún texto

Comprueba si `main` llama a `dbg()` o a `std.sys.Stdio.write_out()`. Una función puede devolver un resultado y dejar que quien la llama decida si lo muestra.

[Volver al temario](./#temario) · [Referencia oficial de errores](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/references/errors.md)
