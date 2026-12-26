# Proyecto Ja

Sitio de proyectoja.cl: hub de proyectos con la identidad «sticker con tildes».

- `index.html`: la página completa (un solo archivo, sin build).
- `marca/`: logos y stickers en SVG. `favicon.svg`: icono de pestaña.
- `img/`: portadas de proyectos.
- `simuladores-educativos/`: buscador de simuladores para profesores. Para sumar uno basta con su carpeta, su portada en `img/` y una entrada en `catalogo.js`; el inicio y el buscador leen de ahí. `visor.css` y `visor.js` son el visor que comparten todos los simuladores (modelo a pantalla completa, botones y hoja inferior).

Se publica tal cual: cualquier hosting estático (Cloudflare Pages, GitHub Pages, Netlify) sirve la carpeta raíz.
