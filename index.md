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

<ol class="course-lessons">
{% for item in site.data.lecciones %}
  <li><a href="{{ item.ruta | relative_url }}">{{ item.titulo }}</a><p>{{ item.tema }}</p></li>
{% endfor %}
</ol>

## Otros cursos

[Mr.Mars Python](https://cosmos2614.github.io/Mr.Mars-Python/)
