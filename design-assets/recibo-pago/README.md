# Recibo de pago — Barra de café para eventos

`recibo-<folio>.pdf` (carta, 1 página) + `recibo-<folio>.png` (300 dpi, para mandar por WhatsApp).

Fuente editable: `src/pages/design-assets/recibo-pago.astro` (gitignorada). Todo se llena en el objeto `recibo`:
folio, cliente, evento, fecha y lugar, servicio, el pago (concepto, monto, fecha, forma de pago, referencia),
número de pago ("1 de 3"), próximos pagos, total del servicio y lo pagado antes. El saldo y la cantidad con letra
se calculan solos. Si no hay referencia o contacto, esa fila no sale.

Para el siguiente pago del mismo evento: nuevo folio, `pago` con el segundo pago, `numeroPago: "2 de 3"`,
`pagadoAntes` con lo ya pagado y quita de `proximos` el pago que se está recibiendo.

No es factura: no lleva RFC ni datos fiscales. Sin logo en el header; fecha de emisión y lugar en el pie.

Exportar (con `astro dev --background` corriendo):

    PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/recibo-pago/generate.mjs
