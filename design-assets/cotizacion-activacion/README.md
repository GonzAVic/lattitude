# Cotización — Barra de café para activación de marca

`cotizacion-activacion-fanfa-<N>-bebidas.pdf` (carta, 2 páginas) + `-p1.png` / `-p2.png` (300 dpi, para mandar por WhatsApp).

Fuente editable: `src/pages/design-assets/cotizacion-activacion/[bebidas].astro`; las variantes (70 y 100 bebidas, con su total) están en `getStaticPaths` (gitignorada), hecha a partir de la cotización de boda. Datos del evento en el objeto `evento` al inicio del archivo; lo que quede en `null` sale como "Por confirmar".

Exportar (con `astro dev --background` corriendo):

    PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/cotizacion-activacion/generate.mjs
