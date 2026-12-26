# Ticket R5b — Boarding pass (58 mm)

`ticket.html` es el diseño tal cual (384 px de ancho, blanco y negro). La impresora de barra lo dibuja con
`printer-agent/ticket.py`, que respeta sus medidas y fuentes y agrega CARRY-ON (productos y nota).

- `stamps.mjs` genera `printer-agent/stamps/` (los 16 sellos, sin fecha) y `reference.png` (el HTML tal cual,
  para comparar con lo que dibuja ticket.py).
- `avatar.png` solo sirve para la referencia.

Datos que llena el agente: Nº y FLIGHT = número del pedido del día; PASSENGER = nombre e inicial; FROM → TO = el
vuelo del pedido (aeropuertos de `src/lib/aeropuertos.ts`, con la ciudad debajo; el primero sale de MID y cada día
nuevo sale de donde aterrizó el anterior); DATE/BOARDED = día del pedido; BOARDING = hora; SEAT = piezas; CLASS FIRST
y GATE BAR fijos; sello con la fecha del pedido en su formato local, girado entre -12° y 12°: el de la ciudad de
destino si tiene sello (CDG, NRT, FCO, AMS, BER, LIS, ICN, ATH, IST, CAI, KEF, GRU, EZE, JFK, VIE, MAD), si no uno al
azar. Pedidos sin vuelo (de antes) salen como antes: LAT → 3 letras del nombre.
