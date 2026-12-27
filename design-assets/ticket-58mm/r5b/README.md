# Ticket R5b — Boarding pass (58 mm)

`ticket.html` es el diseño tal cual (384 px de ancho, blanco y negro). La impresora de barra lo dibuja con
`printer-agent/ticket.py`, que respeta sus medidas y fuentes y agrega CARRY-ON (productos y nota).

- `stamps.mjs` genera `printer-agent/stamps/` (un sello de entrada por país, 36, sin fecha ni ciudad) y
  `reference.png` (el HTML tal cual, para comparar con lo que dibuja ticket.py).
- `avatar.png` solo sirve para la referencia.

Datos que llena el agente: Nº y FLIGHT = número del pedido del día; PASSENGER = nombre e inicial; FROM → TO = el
vuelo del pedido (aeropuertos de `src/lib/aeropuertos.ts`, con la ciudad debajo; el primero sale de MID y cada día
nuevo sale de donde aterrizó el anterior); DATE/BOARDED = día del pedido; junto a la foto también SEAT = piezas y
BOARDING = hora (ya no hay fila GATE / SEAT / BOARDING); CLASS FIRST fijo. Después del vuelo: "You've officially
arrived." con WELCOME TO + ciudad grande + país del destino, y el sello de entrada del país del destino (palabra y
fecha en su idioma, "CIUDAD · CÓDIGO" escrito al imprimir), girado entre -12° y 12°; países sin sello: uno genérico
ENTRY con código y ciudad. Luego CARRY-ON. Pedidos sin vuelo (de antes) salen como antes: LAT → 3 letras del nombre
y un sello al azar.
