# Póster — Barra de café para eventos

`poster-eventos.pdf` (carta vertical, 8.5×11 in, para imprimir) + `poster-eventos.png` (2550×3300, 300 dpi). Para el muro de noticias de la tienda.

Fuente editable: `src/pages/design-assets/eventos-poster.astro` (gitignorada). Textos de `events.es` en `src/i18n/content.ts` (la página `/eventos/`). El QR lleva a `https://lattitudecoffee.mx/eventos/?utm_source=poster&utm_medium=print&utm_campaign=eventos`, para ver en Analytics cuántas visitas llegan desde el póster.

Exportar (con `astro dev --background` corriendo):

    PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/eventos-poster/generate.mjs
