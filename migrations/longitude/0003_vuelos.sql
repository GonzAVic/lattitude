-- Vuelos de /pedir/ (2026-12-22). Cada pedido es un vuelo de origin a dest (códigos IATA de
-- src/lib/aeropuertos.ts). El primero de cada tarjeta sale de Mérida (MID); un día nuevo de pedidos sale
-- de donde aterrizó el anterior; los pedidos del mismo día repiten el vuelo del día.
-- Los pedidos de antes de esto quedan en NULL y no cuentan como vuelos.
ALTER TABLE orders ADD COLUMN origin TEXT;
ALTER TABLE orders ADD COLUMN dest TEXT;
