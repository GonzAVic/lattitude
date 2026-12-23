# Cupones de 10% de descuento — Lattitude × fan&fa (hoja carta)

`cupones-10.pdf` (carta vertical, 8.5×11 in, 2 páginas: frente y reverso) + `cupones-10.png` y `cupones-10-reverso.png` (2550×3300, 300 dpi).

21 cupones por hoja (3 × 7), de 2.5×1.43 in cada uno, pegados entre sí: un corte por línea. Marcas de corte leves:
líneas punteadas gris claro sobre la hoja y miras grises en el margen. Imprimir al 100% ("Tamaño real", sin ajustar a la página).
Texto: "10% off", "Preséntalo en barra" y las coordenadas. Sin vigencia.

Reverso: misma cuadrícula, sin guías; en cada cupón, centrados, un QR de la ubicación (https://maps.app.goo.gl/Z8L3mJFAC32dR3XL7) y uno de Instagram (https://www.instagram.com/lattitudecoffee). Imprimir a doble cara, volteando por el borde largo; como todos los cupones son iguales, el reverso coincide aunque la impresora lo espeje.

Fuente editable: `src/pages/design-assets/cupon-descuento.astro` (gitignorada).

Exportar (con `astro dev --background` corriendo):

    PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/cupon-descuento/generate.mjs
