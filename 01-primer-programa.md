---
layout: curso
leccion: 1
title: Tu primer saludo
permalink: /01-primer-programa.html
---

# Lección 1 · Tu primer saludo

[Probar el saludo en la terminal web](terminal.html){: .action-link .primary}

En la terminal pulsa **Ejecutar**. Verás `Hola, Marte`. Cambia `Marte` por tu nombre y vuelve a ejecutar. Puedes empezar directamente desde el navegador.

## Cómo funciona

```blood
namespace hola

fn saludo(nombre: str) -> str {
    "Hola, $nombre"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let texto = saludo("Marte")
    std.sys.Stdio.write_out("$texto\n")?
}

test "saluda" {
    assert saludo("Blood") == "Hola, Blood"
}
```

1. **`main`** es el punto de entrada. Llama a `saludo` con el texto `"Marte"`.
2. **`saludo`** recibe un nombre de tipo `str`. Dentro del texto, `$nombre` se sustituye por su valor. La última expresión devuelve el saludo.
3. **`write_out`** muestra ese texto. El carácter `\n` añade un salto de línea. La declaración de `main` indica el servicio de salida que usa y el fallo que puede propagar.

## Reto

Cambia `Hola` por `Bienvenido` dentro de la función. Pulsa **Ejecutar** y luego **Probar**. El programa ya dirá «Bienvenido», pero la prueba seguirá esperando «Hola». Actualiza la expectativa y comprueba que pasa.

## Instalar Blood después de practicar

Cuando quieras trabajar con el compilador oficial, [sigue la instalación para tu sistema](https://github.com/anomalyco/blood/tree/v0.0.28#readme). Crea un proyecto y abre su carpeta:

```sh
blood --version
blood new hola
cd hola
blood check
blood test
blood run
```

`check` comprueba el proyecto, `test` ejecuta las pruebas y `run` arranca el programa.
