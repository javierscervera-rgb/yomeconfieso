# yomeconfieso

Web [www.yomeconfieso.es](https://www.yomeconfieso.es): guía para el examen de conciencia y la confesión.

## Estructura

- `index.html` — portada
- `saber-mas/` — antes de empezar: qué es la confesión, sus cinco partes, dudas y vídeos
- Las cinco partes de la confesión:
  1. Examen de conciencia — `2-examen*/` (juego de selección o selección de cartas) y `3-preguntas*/`, en seis versiones: niños (`-primaria`), jóvenes (`-jovenes`), novios (`-novios`), adultos (sin sufijo), matrimonios (`-matrimonios`) y abuelos (`-abuelos`). Las palabras y preguntas (1 genérica para «Poco», 2 concretas para «Regular», 3 incisivas para «Mucho») están en `herramientas/examenes.txt`: las de yomeconfieso, completadas con el examen de la [Parroquia San Sebastián Mártir](https://www.sansebastianmartir.es/confesion#examen)
  2. Dolor de los pecados — `dolor/`
  3. Propósito de la enmienda — `proposito/`
  4. Decir los pecados al confesor — `5-ayudas/` (antes de entrar) y `6-paso-a-paso/`
  5. Cumplir la penitencia — `7-final/`
- Examen especial de Adviento: `examen-adviento/`, sin juego ni cartas; el texto y una pregunta por punto están en `herramientas/examen-adviento.txt`. Cada pregunta se responde con su frecuencia (`js/adviento.js`) y se guarda para la confesión paso a paso. Se destaca en la portada y en `comenzar/`
- «Ir directamente a todas las preguntas»: `examen-completo*/`, con el examen de San Sebastián Mártir tal cual (`herramientas/examen-sansebastian.txt`); cada pregunta se responde con su frecuencia y se guarda para la confesión
- `contacto/`
- `0-intro/`, `0-dudas/`, `1-prepara/`, `4-dos-cosas/` — redirecciones a las páginas nuevas
- `css/estilo.css` — diseño común · `js/` — cartas, parroquias y funciones comunes
- `original/` — copia del código de IONOS · `herramientas/` — scripts de construcción

Para regenerar todo: `./herramientas/construir.sh` (parte de `original/` y aplica las mejoras en orden).

## Recorrido

Los datos del examen pasan de una página a otra con `localStorage` en el navegador; no se envía nada a ningún servidor.
