# Flyer — Barra de café para eventos (publicidad)

`flyer-eventos.pdf` (carta vertical, 8.5×11 in, para imprimir) + `flyer-eventos.png` (2550×3300, 300 dpi). Para pegar en la cafetería.

Solo publicidad: sin precios ni pasos de cómo funciona (eso va en `design-assets/eventos-poster/` y en los planes).
Ilustración de la barra en "U" (paredes negras, cubierta de puntos), frase de /eventos/, tipos de evento, 3 bebidas firma, WhatsApp, Instagram y QR.
Sin logo en el header.

El QR lleva a `https://lattitudecoffee.mx/eventos/?utm_source=flyer&utm_medium=print&utm_campaign=eventos`
(distinto del póster, `utm_source=poster`, para ver en Analytics cuál trae más visitas).

Fuente editable: `src/pages/design-assets/eventos-flyer.astro` (gitignorada).

Exportar (con `astro dev --background` corriendo):

    PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/eventos-flyer/generate.mjs
