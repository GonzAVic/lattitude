// Invitado → tarjeta (2026-12-26). POST /api/pedidos/vincular — { card, guest: { token } }
// Cuando alguien que pidió como invitado saca su tarjeta de lealtad, /pedir/ llama aquí una vez: sus pedidos
// (y con ellos sus vuelos) pasan del código de invitado al de su tarjeta, para que no empiece de cero en Mérida.
// Solo si la tarjeta todavía no tiene pedidos: así nunca se mezclan dos recorridos distintos.
//   200 { ok, linked }   linked = pedidos que pasaron a la tarjeta (0 si no había o la tarjeta ya tenía)
//   401 { error: "card" }
import { json, sameOrigin } from "../../../src/lib/longitude-server";
import { cardFromRequest, guestCode, validGuestToken, verifyCard, type PedidosCtx } from "../../../src/lib/pedidos";

export async function onRequestPost({ request, env }: PedidosCtx) {
  if (!sameOrigin(request)) return json(403, { error: "forbidden" });
  const b = (await request.json().catch(() => null)) as { guest?: { token?: unknown } } | null;
  const member = await verifyCard(env, cardFromRequest(request, b));
  if (!member || member === "no_avatar") return json(401, { error: "card" });
  const token = b?.guest?.token;
  if (!validGuestToken(token)) return json(200, { ok: true, linked: 0 });

  const guest = await guestCode(token);
  const has = await env.DB.prepare(`SELECT COUNT(*) AS n FROM orders WHERE member_code = ?1`).bind(member.code).first<{ n: number }>();
  if ((has?.n ?? 0) > 0) return json(200, { ok: true, linked: 0 });
  const r = await env.DB.prepare(`UPDATE orders SET member_code = ?1 WHERE member_code = ?2`).bind(member.code, guest).run();
  return json(200, { ok: true, linked: r.meta.changes });
}
