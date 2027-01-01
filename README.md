# Proyecto Ja

Sitio de proyectoja.cl: hub de proyectos con la identidad «sticker con tildes».

- `index.html`: la página completa (un solo archivo, sin build).
- `marca/`: logos y stickers en SVG. `favicon.svg`: icono de pestaña.
- `img/`: portadas de proyectos.
- `simuladores-educativos/`: buscador de simuladores para profesores: se elige asignatura y curso y aparecen todos los OA, con los que ya tienen simulador. Los OA (resúmenes) están en `oa.js`; el cruce es por asignatura, curso y número de OA. Para sumar uno basta con su carpeta, su portada en `img/` y una entrada en `catalogo.js`; el inicio y el buscador leen de ahí. `visor.css` y `visor.js` son el visor que comparten todos los simuladores (modelo a pantalla completa, botones y hoja inferior).
- `roco/voz/`: página para donar audios de «Hola, Roco» (PHP). Los audios se guardan fuera de `public_html`, en `roco-audios/`; `panel.php` es el panel privado y su clave está en `roco-audios/clave.txt`.
- `el-mas-mono-del-ano/`: ranking de amigos (PHP). Los puntos se guardan fuera de `public_html`, en `mono-ranking/`, con un respaldo por día. Ver es libre; anotar pide la clave del grupo, que en `api.php` está solo como hash.
- `<simulador>/voz/`: audios grabados con Chatterbox y `lista.js` (frase → archivo). Los reproduce `simuladores-educativos/voz.js`; si falta una frase, la lee la voz del navegador. Si cambias un texto que se lee en voz alta, hay que grabarlo de nuevo.

Se publica tal cual: cualquier hosting estático (Cloudflare Pages, GitHub Pages, Netlify) sirve la carpeta raíz.
