---
layout: curso
title: Blood desde cero
permalink: /
---

<section class="course-hero">
  <div>
    <h1>Aprende Blood desde cero</h1>
    <p>Escribe tu primer programa en el navegador. Después aprende a gestionar la memoria y a probar tu código con ejercicios en español.</p>
    <a id="primer-programa" class="action-link primary" href="{{ '/01-primer-programa.html' | relative_url }}">Empezar →</a>
  </div>
  <div class="hero-rocket">{% include cohete.html %}</div>
</section>

## Temario

Sigue las seis lecciones en orden. Los ejemplos usan el subconjunto de Blood que ejecuta la terminal del curso, con la versión oficial **0.0.28** como referencia.

{% assign modulos = site.data.lecciones | group_by: "modulo" %}
{% assign numero = 1 %}
{% for modulo in modulos %}
<section class="course-module" aria-labelledby="modulo-{{ forloop.index }}">
  <h3 id="modulo-{{ forloop.index }}">{{ modulo.name }}</h3>
  <ol class="course-lessons" start="{{ numero }}">
  {% for item in modulo.items %}
    <li><a href="{{ item.ruta | relative_url }}">{{ item.titulo }}</a><p>{{ item.tema }}</p></li>
  {% endfor %}
  </ol>
</section>
{% assign numero = numero | plus: modulo.size %}
{% endfor %}

## Si un ejercicio falla

[Consulta la guía de depuración](depurar.html) para interpretar errores de sintaxis, pruebas y préstamos.

## Otros cursos

[Mr.Mars Python](https://cosmos2614.github.io/Mr.Mars-Python/)
