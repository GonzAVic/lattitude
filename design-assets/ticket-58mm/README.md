# Tickets de recuerdo 58 mm — 3 versiones

No son el ticket de compra: no llevan precios. Se imprimen aparte, con el avatar del cliente, para que se lo lleve.

`ticket-v1.png`, `ticket-v2.png`, `ticket-v3.png`: PNG en blanco y negro puro (1 bit) de **384 px de ancho** = los 48 mm imprimibles de un rollo de 58 mm a 203 dpi (1 px = 1 punto). Sin fondos negros (gastan cabezal y papel, y se manchan). Se mandan tal cual como imagen raster (ESC/POS `GS v 0`) o desde la app de la impresora, sin escalar. `preview-tickets.png`: los tres lado a lado.

Fuente editable: `src/pages/design-assets/ticket-58mm.astro` (gitignorada). Cliente de ejemplo; en producción el nombre, avatar y número de visita salen de Lomu y la bebida del pedido.

| Versión | Idea | Por qué se comparte |
|---|---|---|
| V1 · Pase de abordar | Como el pase de Longitude: ANA → LAT, pasajera con su avatar, vuelo = nº de visita, lo que pidió "a bordo" y talón con código de barras. | Un boarding pass con tu cara es foto obligada; el nº de vuelo sube con cada visita. |
| V2 · Retrato | El avatar grande en un visor de cámara, su nombre y una sola frase seca. | Es un retrato de la persona; la frase cambia y da tema para subirlo. |
| V3 · Sello del mes | Sello circular con su avatar y la fecha: "Estuviste aquí". Un diseño de sello distinto cada mes. | Coleccionable: 12 sellos al año, la gente los junta y los muestra. |

## Rondas

Cada ronda guarda sus PNG y una copia de la fuente en `ronda-N/` (la página local siempre tiene la ronda más nueva). Todas se ven juntas en el canvas "Tickets 58 mm — Lattitude" (https://claude.ai/artifact/E3aaSgdd41PCkb7BF4UM37).

- Ronda 1 (precios, fondos negros): no se guardó.
- Ronda 2: Inter + mono, sin precios ni fondos negros. Avatar anterior.
- Ronda 3: todo en Departure Mono (`fonts/`, SIL OFL; usar 11/22/33/44/66 px para que caiga en puntos enteros). Avatar nuevo (chongo, sonrisa).

Exportar (con `astro dev --background` corriendo):

    PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] RONDA=<n> node design-assets/ticket-58mm/generate.mjs
