# Cardón · demo de estudio de arquitectura

Sitio de demostración para un estudio de arquitectura **ficticio** del noroeste argentino. Las obras, los datos de contacto y los textos son inventados. Los nombres del equipo son de personas reales, pero sus puestos en el estudio son inventados. Las fotos son de [Unsplash](https://unsplash.com/license) y no muestran obras reales.

## Idea

Cada obra trae el color de la tierra de su lugar (piedra de Tafí, ladrillo de Lules, verde de la yunga, azul del Aconquija, ocre de Amaicha, arenisca de Cafayate). El sitio es una "carta de tierras": la primera pantalla son seis franjas de pigmento que se abren y muestran cada obra.

## Stack

- [Astro](https://astro.build) 7, salida 100 % estática, sin JS salvo el filtro de obras, el formulario y la cabecera que se esconde al bajar.
- Archivo Variable (ancho y peso variables) servida desde el propio sitio.
- Fotos desde el CDN de Unsplash con `srcset` y `auto=format` (AVIF/WebP según el navegador).
- Transiciones entre páginas con View Transitions (la foto de la obra viaja de la carta a su página).

## Correr en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run check    # revisa tipos y plantillas
```

## Publicar

Preview: https://demo-arquitecto.facundoechavarria.workers.dev

Cada push a `main` dispara la acción `Publicar preview`, que compila el sitio y lo deja en la rama `publicado`. Un Worker de Cloudflare (`demo-arquitecto`, plan gratis, código en `worker/worker.js`) sirve esa rama; los cambios se ven en unos 5 minutos. El repo tiene que seguir público para que el Worker pueda leer la rama.

Como es un sitio estático, también sirve en Cloudflare Pages (comando `npm run build`, carpeta `dist`), Netlify o cualquier hosting.

## Dónde se cambia el contenido

- `src/data/obras.ts`: obras, fotos, equipo y datos de contacto (el WhatsApp y el mail son de mentira). Cada foto puede llevar `foco` (qué parte no se puede perder al recortar) y `formato` (`ancha` o `vertical` en la galería).
- `src/data/pigmentos.ts`: colores de cada obra.
- `src/styles/global.css`: tokens de diseño.
- `DESIGN.md` y `PRODUCT.md`: sistema visual y producto, para seguir trabajando con Impeccable.

## Modo demo

Con `contacto.demo: true`, el formulario muestra el mensaje armado en la misma página en vez de abrir WhatsApp, y el teléfono y el mail aparecen como texto. Así nadie termina en un número que no existe. Con `demo: false` vuelve a abrir WhatsApp y los enlaces se activan.

## Para un cliente real

Poner `demo: false` en `contacto`, reemplazar fotos, textos de obra, equipo, número de WhatsApp, mail, quitar `noindex` en `src/layouts/Base.astro` y el aviso de demo del pie.
