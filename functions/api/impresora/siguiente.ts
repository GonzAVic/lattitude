// Impresora de barra (2026-12-18). GET /api/impresora/siguiente — solo la Raspberry Pi
// (Authorization: Bearer <PRINTER_TOKEN>). Toma el pedido pendiente más antiguo, lo marca
// "printing" y lo devuelve listo para dibujar; 204 si no hay nada.
//
// Nunca se imprime dos veces solo: un pedido que quedó "printing" sin respuesta (la Pi se
// reinició o perdió WiFi justo al imprimir) pasa a "failed" y se reimprime a mano.
// Un pedido que esperó más de EXPIRE_MIN sin imprimirse (la Pi estaba apagada) también pasa a "failed".
import { json } from "../../../src/lib/longitude-server";
import { TZ } from "../../../src/lib/longitude-rules";
import { EXPIRE_MIN, PRINT_LEASE_MIN, printerAuthorized, type Avatar, type OrderItem, type PedidosCtx } from "../../../src/lib/pedidos";
import { bustSvg } from "../../../src/scripts/peeps";
import { airport } from "../../../src/lib/aeropuertos";

type Row = { id: number; number: number; day: string; name: string; avatar: string; items: string; notes: string | null; created_at: string; member_code: string; origin: string | null; dest: string | null };

const merida = (utc: string) =>
  new Intl.DateTimeFormat("es-MX", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(`${utc.replace(" ", "T")}Z`));

export async function onRequestGet({ request, env }: PedidosCtx) {
  if (!printerAuthorized(request, env)) return json(401, { error: "unauthorized" });

  await env.DB.batch([
    env.DB.prepare(`UPDATE orders SET status = 'failed', error = 'sin respuesta de la impresora (puede que sí haya salido)', updated_at = datetime('now')
      WHERE status = 'printing' AND updated_at < datetime('now', ?1)`).bind(`-${PRINT_LEASE_MIN} minutes`),
    env.DB.prepare(`UPDATE orders SET status = 'failed', error = 'no se imprimió a tiempo', updated_at = datetime('now')
      WHERE status = 'pending' AND created_at < datetime('now', ?1)`).bind(`-${EXPIRE_MIN} minutes`),
  ]);

  const job = await env.DB.prepare(
    `UPDATE orders SET status = 'printing', updated_at = datetime('now')
     WHERE id = (SELECT id FROM orders WHERE status = 'pending' ORDER BY id LIMIT 1) AND status = 'pending'
     RETURNING id, number, day, name, avatar, items, notes, created_at, member_code, origin, dest`,
  ).first<Row>();
  if (!job) return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });

  const avatar = JSON.parse(job.avatar) as Avatar;
  const items = JSON.parse(job.items) as OrderItem[];
  return json(200, {
    id: job.id,
    number: job.number,
    day: job.day,
    time: merida(job.created_at),
    name: job.name,
    member_code: job.member_code,
    items: items.map((i) => ({ name: i.name, n: i.n, mods: i.mods ?? [] })), // sin precios: se cobra en barra
    notes: job.notes ?? "",
    // El vuelo (FROM → TO del ticket): { code, city, country, lat, lon }; null en pedidos de antes de los vuelos.
    origin: airport(job.origin) ?? null,
    dest: airport(job.dest) ?? null,
    avatar,
    // El dibujo ya armado (Open Peeps, líneas negras): la Pi solo lo convierte a imagen.
    avatar_svg: bustSvg(avatar),
  });
}
