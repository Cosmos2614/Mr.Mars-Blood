---
layout: curso
leccion: 5
title: Efectos tipados y errores
permalink: /05-efectos-y-errores.html
---

# Efectos tipados y errores

## Lectura guiada

> **`needs` declara los servicios que una función requiere. `fails` declara los errores que puede propagar.**

Resumen en español de la referencia oficial de Blood 0.0.28. [Abrir la sección oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/references/language.md#services) · [Ver el ejemplo oficial](https://github.com/anomalyco/blood/blob/v0.0.28/skills/blood/examples/hello.blood)

## Explicación

En el ejemplo oficial, `main` requiere `std.sys.Stdio` para escribir y puede propagar `std.sys.IoError`. El signo `?` propaga el fallo de la escritura al llamador. `greet` solo construye el texto.

## Ejemplo completo en la terminal

`mensaje` solamente construye un texto. `mostrar` declara que necesita el servicio de salida `Stdio` y que puede fallar con `IoError`. El `?` propaga el error de escritura a quien hizo la llamada. Probar `mensaje` solo requiere comprobar el texto devuelto.

```blood
namespace efectos

fn mensaje(puntos: u64) -> str {
    "Puntos: $puntos"
}

fn mostrar(texto: str) needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("$texto\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    mostrar(mensaje(7))
}

test "prepara el mensaje sin escribir en la terminal" {
    assert mensaje(7) == "Puntos: 7"
}
```

Copia el bloque completo en la [terminal web](terminal.html). Con **Ejecutar** debe aparecer `Puntos: 7`. Pulsa **Probar** para verificar las pruebas del ejemplo.

**Prueba un cambio.** Cambia el valor pasado a `mensaje` dentro de `main`. La salida cambiará, pero la prueba seguirá comprobando el caso con siete puntos. La terminal web permite recorrer este flujo y el compilador oficial valida las declaraciones de efectos.

## Practica

Señala qué función puedes probar comparando dos cadenas y qué llamada puede fallar al escribir en la terminal. Después revisa cómo declara un fallo el ejemplo `at`.

<details>
<summary>Ver solución razonada</summary>

Puedes probar `greet` comparando el texto devuelto. `std.sys.Stdio.write_out` puede fallar. En `at`, `fails { NotFound }` declara el fallo que propaga `v.get(i)?`.

</details>

[Volver al temario](./#temario)
