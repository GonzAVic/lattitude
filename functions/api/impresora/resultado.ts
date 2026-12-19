// Impresora de barra (2026-12-18). POST /api/impresora/resultado — solo la Raspberry Pi.
// { id, ok: true }            el ticket salió
// { id, ok: false, error }    no salió (sin papel, desconectada…): queda "failed" con el error
import { json } from "../../../src/lib/longitude-server";
import { printerAuthorized, type PedidosCtx } from "../../../src/lib/pedidos";

export async function onRequestPost({ request, env }: PedidosCtx) {
  if (!printerAuthorized(request, env)) return json(401, { error: "unauthorized" });
  const b = (await request.json().catch(() => null)) as { id?: unknown; ok?: unknown; error?: unknown } | null;
  const id = Number(b?.id);
  if (!Number.isInteger(id) || id < 1) return json(400, { error: "invalid", field: "id" });
  const ok = b?.ok === true;
  const error = ok ? null : String(b?.error ?? "error").slice(0, 200);
  // También acepta uno ya marcado "failed" por falta de respuesta: el aviso llegó tarde, pero llegó.
  const r = await env.DB.prepare(
    `UPDATE orders SET status = ?2, error = ?3, updated_at = datetime('now') WHERE id = ?1 AND status IN ('printing', 'failed')`,
  ).bind(id, ok ? "printed" : "failed", error).run();
  return json(200, { ok: true, updated: r.meta.changes });
}
