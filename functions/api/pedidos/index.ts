// Pedidos en la cafetería (2026-12-18). /api/pedidos
//
// POST { card, order, items: [{ id, n }], notes }   crea el pedido (o devuelve el mismo si `order` ya existe)
//   card  = token de la tarjeta de lealtad (si falta, se lee la cookie lt_card que pone /api/card-session)
//   order = token aleatorio del pedido en el navegador (32 hex): reenviar no duplica
//   200 { ok, number, name, flight: { from, to } }   (from/to = aeropuerto, ver src/lib/aeropuertos.ts)
//   401 { error: "card" }        sin tarjeta válida
//   409 { error: "no_avatar" }   la tarjeta no tiene avatar guardado
//   400 { error: "invalid", field }
//   429 { error: "pending" | "rate" }   (límites por tarjeta)
//
// GET ?order=<token>  →  { status, number }  para que la página muestre "en barra" / "impreso"
import { json, sameOrigin } from "../../../src/lib/longitude-server";
import { nowMerida } from "../../../src/lib/longitude-rules";
import {
  MAX_ITEMS, MAX_PENDING_PER_CARD, PER_CARD_PER_HOUR,
  cardFromRequest, findItem, validOrderToken, verifyCard, type OrderItem, type PedidosCtx,
} from "../../../src/lib/pedidos";
import { HOME, airport, pickDestination } from "../../../src/lib/aeropuertos";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");

type Saved = { number: number; name: string; origin: string | null; dest: string | null };
const reply = (o: Saved) => {
  const from = airport(o.origin), to = airport(o.dest);
  return { ok: true, number: o.number, name: o.name, flight: from && to ? { from, to } : null };
};

export async function onRequestPost({ request, env }: PedidosCtx) {
  if (!sameOrigin(request)) return json(403, { error: "forbidden" });
  const b = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return json(400, { error: "invalid", field: "body" });

  const order = b.order;
  if (!validOrderToken(order)) return json(400, { error: "invalid", field: "order" });

  // Reenvío del mismo pedido (doble toque, red lenta): se devuelve el que ya existe.
  const existing = await env.DB.prepare(`SELECT number, name, origin, dest FROM orders WHERE token = ?1`).bind(order).first<Saved>();
  if (existing) return json(200, reply(existing));

  const member = await verifyCard(env, cardFromRequest(request, b));
  if (member === "no_avatar") return json(409, { error: "no_avatar" });
  if (!member) return json(401, { error: "card" });

  // Precios y nombres del menú del servidor; del navegador solo se acepta id y cantidad.
  const counts = new Map<string, number>();
  for (const i of (Array.isArray(b.items) ? b.items : []).slice(0, 40) as { id?: unknown; n?: unknown }[]) {
    const id = text(i?.id, 80);
    const n = Math.max(0, Math.min(MAX_ITEMS, Math.floor(Number(i?.n) || 0)));
    if (findItem(id) && n > 0) counts.set(id, (counts.get(id) ?? 0) + n);
  }
  const items: OrderItem[] = [...counts].map(([id, n]) => { const c = findItem(id)!; return { id, name: c.name, n, price: c.price }; });
  const pieces = items.reduce((a, i) => a + i.n, 0);
  if (pieces < 1 || pieces > MAX_ITEMS) return json(400, { error: "invalid", field: "items" });
  const notes = text(b.notes, 140);

  // Límites contra abuso (gastar papel o saturar la barra).
  const card = await env.DB.prepare(
    `SELECT SUM(status = 'pending') AS pending, SUM(created_at > datetime('now', '-1 hour')) AS hour FROM orders WHERE member_code = ?1`,
  ).bind(member.code).first<{ pending: number | null; hour: number | null }>();
  if ((card?.pending ?? 0) >= MAX_PENDING_PER_CARD) return json(429, { error: "pending" });
  if ((card?.hour ?? 0) >= PER_CARD_PER_HOUR) return json(429, { error: "rate" });

  // El vuelo: el mismo día se repite el vuelo del día; un día nuevo sale de donde aterrizó el último
  // (o de Mérida, el primero) hacia un aeropuerto que todavía no visita.
  const day = nowMerida().date;
  const { results: past } = await env.DB.prepare(
    `SELECT day, origin, dest FROM orders WHERE member_code = ?1 AND dest IS NOT NULL ORDER BY id DESC`,
  ).bind(member.code).all<{ day: string; origin: string; dest: string }>();
  const last = past[0];
  let origin: string, dest: string;
  if (last && last.day === day && airport(last.origin) && airport(last.dest)) {
    ({ origin, dest } = last);
  } else {
    origin = last && airport(last.dest) ? last.dest : HOME;
    const r = crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
    dest = pickDestination(origin, past.map((p) => p.dest), r).code;
  }

  // Número del día (1, 2, 3…), calculado en la misma sentencia; si dos chocan, se reintenta.
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const row = await env.DB.prepare(
        `INSERT INTO orders (token, day, number, member_code, name, avatar, items, notes, origin, dest)
         SELECT ?1, ?2, COALESCE(MAX(number), 0) + 1, ?3, ?4, ?5, ?6, ?7, ?8, ?9 FROM orders WHERE day = ?2
         RETURNING number`,
      ).bind(order, day, member.code, member.name, JSON.stringify(member.avatar), JSON.stringify(items), notes, origin, dest).first<{ number: number }>();
      return json(200, reply({ number: row!.number, name: member.name, origin, dest }));
    } catch (e) {
      if (!String(e).includes("UNIQUE")) throw e;
      const again = await env.DB.prepare(`SELECT number, name, origin, dest FROM orders WHERE token = ?1`).bind(order).first<Saved>();
      if (again) return json(200, reply(again));
    }
  }
  return json(503, { error: "busy" });
}

export async function onRequestGet({ request, env }: PedidosCtx) {
  const order = new URL(request.url).searchParams.get("order");
  if (!validOrderToken(order)) return json(400, { error: "invalid", field: "order" });
  const row = await env.DB.prepare(`SELECT status, number FROM orders WHERE token = ?1`).bind(order).first<{ status: string; number: number }>();
  return row ? json(200, row) : json(404, { error: "not_found" });
}
