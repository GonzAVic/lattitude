// Imagen para compartir (2026-12-23): "mi vuelo de hoy" en formato historia (1080×1920), hecha en el celular.
// Lleva avatar, nombre, el vuelo, el mapa del recorrido y los números. Nunca el número de tarjeta.
// El texto que acompaña lleva a la portada del sitio, nunca a /pedir/ (esa solo se abre con el QR de la mesa).
import { HOME, airport, km } from "../lib/aeropuertos";
import { flightsMapImage, type Flight } from "./vuelos-mapa";

const W = 1080, H = 1920, PAD = 84;
const SHOP = "21°01'N 89°34'W"; // la tienda (no el aeropuerto)
const INK = "#0a0a0a", BONE = "#f7f5f0";
const SANS = "Inter, Arial, sans-serif";
const MONO = "Menlo, ui-monospace, SFMono-Regular, Consolas, monospace";
const MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];

const svgUrl = (svg: string) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
/** Nada espera más de `ms`: sin red (fuente, logo) la imagen sale igual. */
const within = <T,>(p: Promise<T>, ms: number, fallback: T) => Promise.race([p, new Promise<T>((r) => setTimeout(() => r(fallback), ms))]);
const load = (src: string) => within(new Promise<HTMLImageElement | null>((res) => {
  const i = new Image();
  i.onload = () => res(i);
  i.onerror = () => res(null);
  i.src = src;
}), 4000, null);

/** Texto con espaciado entre letras (canvas no siempre soporta letterSpacing). */
function spaced(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, gap: number, align: "left" | "right" = "left") {
  const widths = [...text].map((c) => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + gap * (text.length - 1);
  let cx = align === "right" ? x - total : x;
  [...text].forEach((c, i) => { ctx.fillText(c, cx, y); cx += widths[i] + gap; });
  return total;
}

/** El texto más grande (hasta `max`) que cabe en `width`. */
function fit(ctx: CanvasRenderingContext2D, text: string, font: (px: number) => string, max: number, width: number) {
  let px = max;
  ctx.font = font(px);
  while (px > 12 && ctx.measureText(text).width > width) { px -= 2; ctx.font = font(px); }
  return px;
}

export type ShareInput = { flights: Flight[]; name: string; avatarSvg?: string; number?: number };

export async function flightImage({ flights, name, avatarSvg, number }: ShareInput): Promise<Blob> {
  const home = airport(HOME)!;
  const last = flights[flights.length - 1];
  const canvas = Object.assign(document.createElement("canvas"), { width: W, height: H });
  const ctx = canvas.getContext("2d")!;
  await within(Promise.all([document.fonts.load(`700 100px Inter`), document.fonts.load(`500 40px Inter`)]).catch(() => []), 2500, []);

  const mapH = 560;
  const [logo, avatar, map] = await Promise.all([
    load("/logotipo.svg"),
    avatarSvg ? load(svgUrl(avatarSvg.includes("xmlns=") ? avatarSvg : avatarSvg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'))) : null,
    flights.length ? load(svgUrl(flightsMapImage(flights, home, { width: W, height: mapH, scale: 2.5 }))) : null,
  ]);

  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = INK;
  ctx.textBaseline = "alphabetic";

  // Encabezado: logo y "Boarding pass"
  if (logo) { const lh = 64; ctx.drawImage(logo, PAD, 92, (logo.width / logo.height) * lh, lh); }
  ctx.font = `600 26px ${MONO}`;
  spaced(ctx, "BOARDING PASS", W - PAD, 140, 6, "right");
  ctx.fillRect(PAD, 196, W - 2 * PAD, 3);

  // Pasajero: avatar y nombre
  const ay = 250, ar = 92;
  ctx.save();
  ctx.beginPath(); ctx.arc(PAD + ar, ay + ar, ar, 0, Math.PI * 2); ctx.fillStyle = BONE; ctx.fill(); ctx.clip();
  if (avatar) ctx.drawImage(avatar, PAD, ay, ar * 2, ar * 2);
  ctx.restore();
  ctx.fillStyle = INK;
  const first = name.split(" ")[0] || "Viajero";
  const nx = PAD + ar * 2 + 40;
  ctx.font = `500 24px ${MONO}`;
  ctx.globalAlpha = 0.55;
  spaced(ctx, "PASAJERO", nx, ay + 60, 5);
  ctx.globalAlpha = 1;
  fit(ctx, `${first}.`, (px) => `700 ${px}px ${SANS}`, 96, W - PAD - nx);
  ctx.fillText(`${first}.`, nx, ay + 150);

  // El vuelo: FROM → TO en grande, con ciudades
  const ry = 560;
  ctx.font = `500 24px ${MONO}`;
  ctx.globalAlpha = 0.55;
  const d = last ? new Date(`${last.day}T12:00:00`) : new Date();
  const flightNo = number ? `LT ${String(number).padStart(3, "0")}` : `LT ${String(flights.length).padStart(3, "0")}`;
  spaced(ctx, `VUELO ${flightNo} · ${d.getDate()} ${MESES[d.getMonth()]} ${d.getFullYear()}`, PAD, ry, 5);
  ctx.globalAlpha = 1;
  const from = last?.from ?? home, to = last?.to;
  // Los dos códigos lo más grandes que quepan con una flecha de al menos 120 px entre ellos.
  const toCode = to?.code ?? "???";
  let cs = 210;
  ctx.font = `700 ${cs}px ${SANS}`;
  while (cs > 80 && ctx.measureText(from.code).width + ctx.measureText(toCode).width + 170 > W - 2 * PAD) { cs -= 6; ctx.font = `700 ${cs}px ${SANS}`; }
  const cy = ry + 40 + cs * 0.78;
  ctx.fillText(from.code, PAD - 6, cy);
  ctx.textAlign = "right";
  ctx.fillText(toCode, W - PAD + 4, cy);
  ctx.textAlign = "left";
  const ax0 = PAD + ctx.measureText(from.code).width + 30, ax1 = W - PAD - ctx.measureText(toCode).width - 30, aym = cy - cs * 0.36;
  if (ax1 - ax0 > 40) {
    ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.moveTo(ax0, aym); ctx.lineTo(ax1, aym); ctx.moveTo(ax1 - 18, aym - 16); ctx.lineTo(ax1, aym); ctx.lineTo(ax1 - 18, aym + 16); ctx.stroke();
  }
  ctx.font = `500 30px ${MONO}`;
  ctx.fillText(from.city.toUpperCase(), PAD, cy + 62);
  ctx.textAlign = "right";
  ctx.fillText((to?.city ?? "Destino sorpresa").toUpperCase(), W - PAD, cy + 62);
  ctx.textAlign = "left";

  // Mapa del recorrido
  const my = 880;
  ctx.fillStyle = BONE;
  ctx.fillRect(0, my, W, mapH);
  if (map) ctx.drawImage(map, 0, my, W, mapH);
  ctx.fillStyle = INK;
  ctx.fillRect(0, my, W, 3);
  ctx.fillRect(0, my + mapH - 3, W, 3);

  // Números
  const total = flights.reduce((a, f) => a + km(f.from, f.to), 0);
  const countries = new Set(flights.map((f) => f.to.country).filter((c) => c !== home.country)).size;
  const laps = total / 40075;
  const sy = my + mapH + 78;
  const cols: [string, string][] = [["VUELOS", String(flights.length)], ["PAÍSES", String(countries)], ["KILÓMETROS", total.toLocaleString("es-MX")]];
  const cw = (W - 2 * PAD) / 3;
  cols.forEach(([k, v], i) => {
    const x = PAD + i * cw;
    ctx.font = `500 22px ${MONO}`; ctx.globalAlpha = 0.55; spaced(ctx, k, x, sy, 4); ctx.globalAlpha = 1;
    fit(ctx, v, (px) => `700 ${px}px ${SANS}`, 84, cw - 20);
    ctx.fillText(v, x, sy + 90);
  });
  ctx.font = `500 30px ${MONO}`;
  const lapsTxt = total ? `${laps < 10 ? laps.toFixed(1) : Math.round(laps)} ${laps >= 0.95 && laps < 1.05 ? "VUELTA" : "VUELTAS"} AL MUNDO DESDE MÉRIDA` : "MI PRIMER VUELO SALE DE MÉRIDA";
  ctx.globalAlpha = 0.75;
  fit(ctx, lapsTxt, (px) => `500 ${px}px ${MONO}`, 28, W - 2 * PAD - 30);
  spaced(ctx, lapsTxt, PAD, sy + 150, 2);
  ctx.globalAlpha = 1;

  // Pie: la tienda, sus coordenadas y la cuenta
  ctx.fillRect(PAD, H - 200, W - 2 * PAD, 3);
  ctx.font = `700 28px ${MONO}`;
  spaced(ctx, "LATTITUDE COFFEE · MÉRIDA", PAD, H - 140, 3);
  ctx.font = `500 26px ${MONO}`;
  ctx.globalAlpha = 0.55;
  spaced(ctx, SHOP, PAD, H - 96, 3);
  ctx.globalAlpha = 1;
  ctx.font = `700 28px ${MONO}`;
  ctx.textAlign = "right";
  ctx.fillText("@lattitudecoffee", W - PAD, H - 140);
  ctx.font = `500 26px ${MONO}`;
  ctx.globalAlpha = 0.55;
  ctx.fillText("El destino es sorpresa", W - PAD, H - 96);
  ctx.globalAlpha = 1;
  ctx.textAlign = "left";

  return new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("canvas"))), "image/png"));
}

/** Compartir (hoja nativa del celular) o, si no se puede, descargar la imagen. */
export async function shareFlight(blob: Blob, flights: Flight[]): Promise<"shared" | "saved" | "cancel"> {
  const last = flights[flights.length - 1];
  const file = new File([blob], `vuelo-lattitude${last ? `-${last.to.code.toLowerCase()}` : ""}.png`, { type: "image/png" });
  const text = last
    ? `Mi vuelo de hoy: ${last.from.code} → ${last.to.code}, ${last.to.city}. Cada café en Lattitude es un vuelo sorpresa ✈︎ @lattitudecoffee lattitudecoffee.mx`
    : "Mi primer vuelo sale de Mérida ✈︎ @lattitudecoffee lattitudecoffee.mx";
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], text }); return "shared"; }
    catch (e) { if ((e as Error).name === "AbortError") return "cancel"; }
  }
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: file.name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return "saved";
}
