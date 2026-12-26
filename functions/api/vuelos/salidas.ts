// Pantalla de salidas en barra (2026-12-23). GET /api/vuelos/salidas — para /salidas/ (la tele de la barra).
// →  { today, legs: [{ id, number, day, time, from, to }] }   del más nuevo al más viejo, últimos 7 días.
// Un vuelo por tarjeta y día (el primer pedido del día, como en "Tus vuelos"). Sin nombres ni tarjetas:
// la pantalla es pública, solo muestra rutas.
import { json } from "../../../src/lib/longitude-server";
import { TZ } from "../../../src/lib/longitude-rules";
import type { PedidosCtx } from "../../../src/lib/pedidos";
import { airport } from "../../../src/lib/aeropuertos";

const ymd = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d);
const hm = (utc: string) =>
  new Intl.DateTimeFormat("es-MX", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(`${utc.replace(" ", "T")}Z`));

export async function onRequestGet({ env }: PedidosCtx) {
  const now = new Date();
  const today = ymd(now), since = ymd(new Date(now.getTime() - 6 * 864e5));
  const { results } = await env.DB.prepare(
    `SELECT id, number, day, created_at, origin, dest FROM orders WHERE id IN (
       SELECT MIN(id) FROM orders WHERE dest IS NOT NULL AND day >= ?1 GROUP BY member_code, day
     ) ORDER BY id DESC LIMIT 80`,
  ).bind(since).all<{ id: number; number: number; day: string; created_at: string; origin: string; dest: string }>();
  const legs = results.flatMap((o) => {
    const from = airport(o.origin), to = airport(o.dest);
    return from && to ? [{ id: o.id, number: o.number, day: o.day, time: hm(o.created_at), from, to }] : [];
  });
  return json(200, { today, legs });
}
