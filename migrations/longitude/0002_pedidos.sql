-- Pedidos en la cafetería (2026-12-18). El cliente pide desde /pedir/ con su tarjeta de lealtad,
-- paga en barra y la Raspberry Pi de la barra imprime el ticket con su avatar.
-- Es también el historial: cada quien ve sus pedidos por su código de tarjeta.
-- Vive en la misma base que Longitude (binding DB) para no crear otra.
CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  token TEXT NOT NULL UNIQUE,             -- del navegador: reenviar no duplica, y con él se ve el estado
  day TEXT NOT NULL,                      -- YYYY-MM-DD, Mérida
  number INTEGER NOT NULL,                -- número del día (1, 2, 3…), el que se llama en barra
  member_code TEXT NOT NULL,              -- código de la tarjeta de lealtad (Lomu)
  name TEXT NOT NULL,                     -- nombre, de Lomu
  avatar TEXT NOT NULL,                   -- JSON {head, face, facialHair, accessories}, de Lomu
  items TEXT NOT NULL,                    -- JSON [{id, name, n, price}] con precios del menú del servidor
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending', -- pending | printing | printed | failed (el motivo va en error)
  error TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT,                        -- último cambio de estado
  UNIQUE (day, number)
);
CREATE INDEX orders_status ON orders (status, id);
CREATE INDEX orders_member ON orders (member_code, id);
