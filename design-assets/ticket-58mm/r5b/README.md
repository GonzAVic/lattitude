# Ticket R5b — Boarding pass (58 mm)

`ticket.html` es el diseño tal cual (384 px de ancho, blanco y negro). La impresora de barra lo dibuja con
`printer-agent/ticket.py`, que respeta sus medidas y fuentes y agrega CARRY-ON (productos y nota).

- `stamps.mjs` genera `printer-agent/stamps/` (los 16 sellos, sin fecha) y `reference.png` (el HTML tal cual,
  para comparar con lo que dibuja ticket.py).
- `avatar.png` solo sirve para la referencia.

Datos que llena el agente: Nº y FLIGHT = número del pedido del día; PASSENGER = nombre e inicial; TO = 3 letras
del nombre; DATE/BOARDED = día del pedido; BOARDING = hora; SEAT = piezas; CLASS FIRST y GATE BAR fijos;
sello al azar con la fecha del pedido en su formato local, girado entre -12° y 12°.
