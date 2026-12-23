# Cotización — Barra de café para boda

`cotizacion-boda-<folio>.pdf` (carta, 2 páginas) + `-p1.png` / `-p2.png` (300 dpi, para mandar por WhatsApp).

Fuente editable: `src/pages/design-assets/cotizacion-boda.astro` (gitignorada). Los datos del evento (novios, fecha, lugar, horario) van en el objeto `evento` al inicio del archivo; lo que quede en `null` sale como "Por confirmar". Folio, fecha de emisión y vigencia también están ahí.

Exportar (con `astro dev --background` corriendo):

    PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/cotizacion-boda/generate.mjs
