// Pedidos en la cafetería (2026-12-18). Ayudas compartidas por la página /pedir/ y las funciones
// functions/api/pedidos y functions/api/impresora. El catálogo sale del mismo menú que /menu/,
// así un precio cambia en un solo lugar (src/i18n/content.ts).
import { menuSections } from "../i18n/content";
import { sameSecret, type D1Database } from "./longitude-server";
import { OPTIONS, stateFromSeed } from "../scripts/peeps";

export type Avatar = { head: string; face: string; facialHair: string | null; accessories: string | null };
// sel = opciones elegidas (src/lib/modificadores.ts); mods = cómo se leen ("Frío", "Leche avena", "+Shot extra").
// price = precio unitario con las opciones.
export type OrderItem = { id: string; name: string; n: number; price: number; sel?: import("./modificadores").Sel; mods?: string[] };
export type PedidosEnv = {
  DB: D1Database;
  PRINTER_TOKEN?: string;   // secreto compartido con la Raspberry Pi
  LOMU_API?: string;        // por defecto https://lomustudio.com
  LOMU_SLUG?: string;       // por defecto lattitude-coffee
  PEDIDOS_FAKE_CARD?: string; // SOLO en .dev.vars: "1" acepta el token "dev" como una tarjeta de prueba
};
export type PedidosCtx = { request: Request; env: PedidosEnv; params?: Record<string, string> };

const slug = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Menú pedible: cada bebida o alimento de /menu/ (español) con un id estable. */
export const CATALOG = menuSections.es.flatMap((sec) =>
  sec.items.map((it) => ({ id: `${sec.id}--${slug(it.name)}`, section: sec.id, sectionTitle: sec.title, name: it.name, price: it.price, coord: it.coord })),
);
const BY_ID = new Map(CATALOG.map((c) => [c.id, c]));
export const findItem = (id: string) => BY_ID.get(id);

export const MAX_ITEMS = 8;           // piezas por pedido (es en barra, no para una oficina)
export const MAX_PENDING_PER_CARD = 2; // pedidos sin imprimir por tarjeta
export const PER_CARD_PER_HOUR = 6;
export const PRINT_LEASE_MIN = 3;      // un trabajo "printing" sin respuesta pasa a "failed" (no se reimprime solo)
export const EXPIRE_MIN = 30;          // un pedido que esperó más que esto sin imprimirse ya no sale
export const HISTORY = 10;             // pedidos que ve cada quien en "Tus pedidos"

const AVATAR_KEY = /^[A-Za-z0-9]{1,24}$/;
export function cleanAvatar(a: unknown): Avatar | null {
  const v = a as Partial<Avatar> | null;
  if (!v || typeof v.head !== "string" || typeof v.face !== "string" || !AVATAR_KEY.test(v.head) || !AVATAR_KEY.test(v.face)) return null;
  const opt = (x: unknown) => (typeof x === "string" && AVATAR_KEY.test(x) ? x : null);
  return { head: v.head, face: v.face, facialHair: opt(v.facialHair), accessories: opt(v.accessories) };
}

export type Member = { code: string; name: string; avatar: Avatar };

/**
 * La tarjeta es la identidad: se pregunta a Lomu con el token del cliente, y de ahí salen
 * el nombre y el avatar que se imprimen (no de lo que mande el navegador).
 * Sin avatar guardado en Lomu no se puede pedir: el ticket lo necesita.
 */
export async function verifyCard(env: PedidosEnv, token: string): Promise<Member | "no_avatar" | null> {
  if (!token || token.length > 1024) return null;
  if (env.PEDIDOS_FAKE_CARD === "1" && token === "dev") {
    return { code: "DEV001", name: "Ana Pérez", avatar: { head: "bun", face: "smile", facialHair: null, accessories: null } };
  }
  const base = (env.LOMU_API ?? "https://lomustudio.com").replace(/\/$/, "");
  const res = await fetch(`${base}/api/lealtad/${env.LOMU_SLUG ?? "lattitude-coffee"}/tarjeta`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
  }).catch(() => null);
  if (!res || !res.ok) return null;
  const data = (await res.json().catch(() => null)) as { ok?: boolean; card?: { code?: string; name?: string; avatar?: unknown; savedAvatar?: unknown } } | null;
  const card = data?.ok ? data.card : null;
  if (!card?.code || !card.name) return null;
  // savedAvatar es el que eligió el cliente; avatar puede ser la cara de festejo temporal.
  // Sin avatar guardado (tarjetas viejas que nunca lo cambiaron): el que /lealtad dibuja con su nombre.
  // Misma semilla exacta que /lealtad (card.name tal cual), para que salga la misma cara.
  const avatar = cleanAvatar(card.savedAvatar) ?? cleanAvatar(card.avatar) ?? cleanAvatar(stateFromSeed(String(card.name)));
  if (!avatar) return "no_avatar";
  return { code: String(card.code).slice(0, 40), name: String(card.name).trim().slice(0, 40), avatar };
}

// --- Invitados (2026-12-26): piden sin tarjeta, solo con nombre y avatar. El navegador guarda un token
// aleatorio (localStorage "lattitude-guest"); su código de cliente es "G-" + 10 hex del SHA-256 del token,
// así cada invitado tiene su historial y sus vuelos. Al sacar la tarjeta, /api/pedidos/vincular los pasa a ella.
export const GUEST_PENDING_MAX = 3;  // pedidos de invitados sin imprimir, todos juntos (no llenar la barra)
export const GUEST_PER_10MIN = 12;   // pedidos de invitados en 10 minutos, todos juntos
const GUEST_NAME = /^[\p{L}\p{M}][\p{L}\p{M} .'-]{0,39}$/u;
export const validGuestToken = (v: unknown): v is string => typeof v === "string" && /^[a-f0-9]{32}$/.test(v);

export async function guestCode(token: string) {
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token)));
  return "G-" + [...h.slice(0, 5)].map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}

/** El invitado del cuerpo { guest: { token, name, avatar } }, o null si algo no es válido. */
export async function guestFromBody(body: unknown): Promise<Member | null> {
  const g = (body as { guest?: { token?: unknown; name?: unknown; avatar?: unknown } } | null)?.guest;
  if (!g || !validGuestToken(g.token)) return null;
  const name = typeof g.name === "string" ? g.name.replace(/\s+/g, " ").trim().slice(0, 40) : "";
  if (!GUEST_NAME.test(name)) return null;
  const avatar = cleanAvatar(g.avatar);
  if (!avatar || !OPTIONS.head.includes(avatar.head) || !OPTIONS.face.includes(avatar.face)) return null;
  if (avatar.facialHair && !OPTIONS.facialHair.includes(avatar.facialHair)) return null;
  if (avatar.accessories && !OPTIONS.accessories.includes(avatar.accessories)) return null;
  return { code: await guestCode(g.token), name, avatar };
}

/** La Pi se identifica con Authorization: Bearer <PRINTER_TOKEN>. */
export function printerAuthorized(request: Request, env: PedidosEnv) {
  const h = request.headers.get("Authorization") ?? "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  return !!env.PRINTER_TOKEN && env.PRINTER_TOKEN.length >= 32 && sameSecret(token, env.PRINTER_TOKEN);
}

/** Token de tarjeta: del cuerpo, o de la cookie lt_card que pone /api/card-session. */
export function cardFromRequest(request: Request, body?: unknown) {
  const t = (body as { card?: unknown } | null)?.card;
  if (typeof t === "string" && t.trim()) return t.trim().slice(0, 1024);
  const m = (request.headers.get("Cookie") ?? "").match(/(?:^|;\s*)lt_card=([^;]+)/);
  try { return m ? decodeURIComponent(m[1]) : ""; } catch { return ""; }
}

export const validOrderToken = (v: unknown): v is string => typeof v === "string" && /^[a-f0-9]{32}$/.test(v);
