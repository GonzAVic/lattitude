# Planes — Barra de café para eventos

`planes-eventos-lattitude.pdf` (carta, 2 páginas) + `-p1.png` / `-p2.png` (300 dpi, para WhatsApp).

Precio por bebida según cuántas bebidas se contraten (se cotiza por bebidas, no por personas):

| Rango | Por bebida |
|---|---|
| Menos de 100 | $65 |
| 100 a 150 | $62 |
| 151 a 200 | $59 |
| Más de 200 | $56 |

Todos: 2 baristas y hasta 3 horas. Precio final para el cliente (sin comisión para el planner). Más IVA con factura.
Incluye, pagos (30 / 30 / 40), condiciones y lo que se necesita en el lugar: los mismos de la cotización de boda.

Menú con pocos insumos: una base fija (calientes clásicas de espresso: Americano, Latte, Latte vainilla, Capuchino,
Flat white; frías de cold brew: Cold brew, Cold brew latte, Cold brew latte vainilla) + 3 insumos de la casa que elige
el cliente, cada uno agrega 1 o 2 bebidas (Chocolate, Horchata → solo Dirty horchata, Caramelo, Frutos rojos, Mango
lychee, Naranja). Menú final: 8 de la base + 4 a 6 de los insumos.
Sin logo en el header; fecha y lugar en el pie de la última página.

Fuente editable: `src/pages/design-assets/planes-eventos.astro` (gitignorada): rangos y precios en `planes`; menú en `base` e `insumos`.

Exportar (con `astro dev --background` corriendo):

    PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/planes-eventos/generate.mjs
