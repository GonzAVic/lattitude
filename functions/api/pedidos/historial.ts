// Pedidos en la cafetería (2026-12-18). POST /api/pedidos/historial — "Tus pedidos" en /pedir/.
// { card } (o la cookie lt_card)  →  { orders: [{ number, day, time, status, items: [{ id, name, n, available }] }] }
// La tarjeta se revisa con Lomu: cada quien ve solo sus pedidos (por su código de tarjeta).
// `available` dice si ese producto sigue en el menú, para "Pedir lo mismo".
// flights: [{ day, from, to }] — un vuelo por día de pedidos, del primero al último, para el mapa "Tus vuelos".
import { json, sameOrigin } from "../../../src/lib/longitude-server";
import { TZ } from "../../../src/lib/longitude-rules";
import { HISTORY, cardFromRequest, findItem, guestCode, validGuestToken, verifyCard, type OrderItem, type PedidosCtx } from "../../../src/lib/pedidos";
import { airport } from "../../../src/lib/aeropuertos";

const merida = (utc: string) =>
  new Intl.DateTimeFormat("es-MX", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(`${utc.replace(" ", "T")}Z`));

export async function onRequestPost({ request, env }: PedidosCtx) {
  if (!sameOrigin(request)) return json(403, { error: "forbidden" });
  const b = await request.json().catch(() => null);
  // Con tarjeta; o invitado ({ guest: { token } }): su historial va por el código que sale de su token.
  const token = cardFromRequest(request, b);
  const card = token ? await verifyCard(env, token) : null;
  const gt = (b as { guest?: { token?: unknown } } | null)?.guest?.token;
  const member = card && card !== "no_avatar" ? card : validGuestToken(gt) ? { code: await guestCode(gt) } : null;
  if (!member) return json(401, { error: "card" });

  const { results } = await env.DB.prepare(
    `SELECT number, day, status, items, created_at FROM orders WHERE member_code = ?1 ORDER BY id DESC LIMIT ?2`,
  ).bind(member.code, HISTORY).all<{ number: number; day: string; status: string; items: string; created_at: string }>();

  // El vuelo de cada día es el de su primer pedido (los demás del día lo repiten).
  const { results: legs } = await env.DB.prepare(
    `SELECT day, origin, dest FROM orders WHERE id IN (
       SELECT MIN(id) FROM orders WHERE member_code = ?1 AND dest IS NOT NULL GROUP BY day
     ) ORDER BY id`,
  ).bind(member.code).all<{ day: string; origin: string; dest: string }>();
  const flights = legs.flatMap((l) => {
    const from = airport(l.origin), to = airport(l.dest);
    return from && to ? [{ day: l.day, from, to }] : [];
  });

  return json(200, {
    flights,
    orders: results.map((o) => ({
      number: o.number,
      day: o.day,
      time: merida(o.created_at),
      status: o.status,
      items: (JSON.parse(o.items) as OrderItem[]).map((i) => ({ id: i.id, name: i.name, n: i.n, sel: i.sel, mods: i.mods ?? [], available: !!findItem(i.id) })),
    })),
  });
}
