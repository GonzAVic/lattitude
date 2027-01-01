// Pasaporte (2026-12-31). Una sola pieza para /lealtad (se abre desde la esquina de la tarjeta) y /pedir (desde
// "Tus vuelos", la confirmación y /pedir/#vuelos): un sello de entrada por vuelo —los mismos del ticket impreso
// (printer-agent/stamps)—, el mapa de vuelos y compartir. El HTML y los estilos viven en Pasaporte.astro.
import { airport, km, type Airport } from "../lib/aeropuertos";
import { track } from "./analytics";

type Slot = { cx: number; cy: number; size: number; weight: number; ls: number; maxw: number };
type Stamp = { file: string; country: string; fmt: string; lang: string | null; shape: string; date: Slot; city: Slot; w: number; h: number };
export type PassportFlight = { day: string; from: Airport; to: Airport };
export type PassportOpen = {
  flights: PassportFlight[];
  name: string;
  code?: string;
  avatarSvg?: string;
  source: string;
  /** Mapa: la línea punteada al siguiente destino y animar el último vuelo (como en /pedir). */
  next?: boolean;
  animate?: boolean;
  /** "map": el mapa es el protagonista (arriba, a todo lo ancho y abierto de entrada), como en /pedir. */
  lead?: "map" | "stamps";
};

const MONTHS: Record<string, string[]> = {
  en: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
  es: ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"],
  pt: ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"],
  nl: ["JAN", "FEB", "MRT", "APR", "MEI", "JUN", "JUL", "AUG", "SEP", "OKT", "NOV", "DEC"],
};
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
const ymd = (day: string) => day.split("-").map(Number) as [number, number, number];
const stampDate = (fmt: string, lang: string | null, day: string) => {
  const [y, m, d] = ymd(day);
  return fmt.replace("YYYY", String(y)).replace("YY", String(y % 100).padStart(2, "0"))
    .replace("MON", (MONTHS[lang ?? "en"] ?? MONTHS.en)[m - 1]).replace("MM", String(m).padStart(2, "0")).replace("DD", String(d).padStart(2, "0"));
};
// Giro y desplazamiento fijos por vuelo (como un sello a mano, pero igual en cada visita)
const hash = (s: string) => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); };

/** Países distintos (todos, México incluido: su sello también va en el pasaporte). */
export const countriesOf = (flights: PassportFlight[]) => new Set(flights.map((f) => f.to.country)).size;

type Passport = { open(o: PassportOpen): void; close(): void; isOpen(): boolean; el: HTMLDialogElement };
let instance: Passport | null | undefined;

/** El pasaporte de la página (el <dialog data-pp> de Pasaporte.astro), o null si la página no lo tiene. */
export function getPassport(): Passport | null {
  if (instance !== undefined) return instance;
  const dlg = document.querySelector<HTMLDialogElement>("[data-pp]");
  if (!dlg) return (instance = null);
  const STAMPS = JSON.parse(dlg.dataset.stamps ?? "[]") as Stamp[];
  const BY_COUNTRY = new Map(STAMPS.map((s) => [s.country, s]));
  const $ = <T extends Element = HTMLElement>(s: string) => dlg.querySelector<T>(s)!;
  const home = airport("MID")!;

  function slotHtml(st: Stamp, slot: Slot, text: string, cls: string) {
    const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;
    return `<span class="pp-slot ${cls}" data-maxw="${slot.maxw / st.w}" style="left:${pct(slot.cx, st.w)};top:${pct(slot.cy, st.h)};font-size:${((slot.size / st.w) * 100).toFixed(3)}cqw;font-weight:${slot.weight};letter-spacing:${((slot.ls / st.w) * 100).toFixed(3)}cqw">${esc(text)}</span>`;
  }
  // Países sin sello propio: el sello redondo genérico del ticket (doble aro, ENTRY, fecha, código, ciudad, país)
  function genericStamp(f: PassportFlight) {
    const [y, m, d] = ymd(f.day);
    const date = `${String(d).padStart(2, "0")} ${MONTHS.en[m - 1]} ${String(y % 100).padStart(2, "0")}`;
    const t = (txt: string, yy: number, size: number, w: number, max: number, fam = "mono") =>
      `<text x="62" y="${yy}" text-anchor="middle" dominant-baseline="middle" font-size="${size}" font-weight="${w}" class="${fam}" textLength="${Math.min(max, txt.length * size * 0.62)}" lengthAdjust="spacingAndGlyphs">${esc(txt)}</text>`;
    return `<svg viewBox="0 0 124 124" class="pp-generic" aria-hidden="true">
      <circle cx="62" cy="62" r="60" fill="none" stroke="currentColor" stroke-width="3"/>
      <circle cx="62" cy="62" r="53.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      ${t("ENTRY", 27, 12, 800, 70)}${t(date, 44, 15, 800, 84)}${t(f.to.code, 66, 26, 900, 84, "sans")}
      ${t(plain(f.to.city), 86, 10, 700, 82)}${t(plain(f.to.country), 99, 8, 400, 66)}</svg>`;
  }
  function stampHtml(f: PassportFlight, i: number) {
    const h = hash(f.day + f.to.code);
    const rot = ((h % 15) - 7).toFixed(1), dx = ((h >> 4) % 13) - 6, dy = ((h >> 8) % 11) - 5;
    const st = BY_COUNTRY.get(f.to.country);
    const art = st
      ? `<div class="pp-art pp-${st.shape}" style="aspect-ratio:${st.w}/${st.h}"><img src="/pasaporte/sellos/${st.file}" alt="" loading="lazy" width="${st.w / 3}" height="${st.h / 3}" />${
          slotHtml(st, st.date, stampDate(st.fmt, st.lang, f.day), "pp-d")}${slotHtml(st, st.city, `${plain(f.to.city)} · ${f.to.code}`, "pp-c")}</div>`
      : genericStamp(f);
    return `<li class="pp-stamp${st ? "" : " is-generic"}" style="--r:${rot}deg;--dx:${dx}px;--dy:${dy}px" aria-label="${esc(`${f.to.city}, ${f.to.country} · ${f.day}`)}">${art}<span class="pp-cap pp-mono">${String(i + 1).padStart(2, "0")} · ${esc(f.to.city)}</span></li>`;
  }
  // El texto del hueco no se sale: más chico; y si la ciudad aún no cabe, sin el código (como en el ticket)
  function fitSlots(root: HTMLElement) {
    root.querySelectorAll<HTMLElement>(".pp-slot").forEach((el) => {
      const box = el.parentElement!.clientWidth * Number(el.dataset.maxw);
      if (!box) return;
      let size = parseFloat(getComputedStyle(el).fontSize);
      const min = size * 0.6;
      if (el.classList.contains("pp-c") && el.scrollWidth > box / 0.85 && el.textContent!.includes(" · ")) el.textContent = el.textContent!.split(" · ")[0];
      while (el.scrollWidth > box && size > min) { size -= 0.5; el.style.fontSize = `${size}px`; }
    });
  }

  let cur: PassportOpen | null = null;
  let mapFor: PassportOpen | null = null;
  let mapCtl: { destroy(): void } | undefined;
  let blob: Promise<Blob> | null = null;

  function paint(o: PassportOpen) {
    const total = o.flights.reduce((a, f) => a + km(f.from, f.to), 0);
    $("[data-pp-n]").textContent = String(o.flights.length);
    $("[data-pp-c]").textContent = String(countriesOf(o.flights));
    $("[data-pp-km]").textContent = total.toLocaleString("es-MX");
    $("[data-pp-name]").textContent = o.name;
    const no = $("[data-pp-no]");
    no.textContent = o.code ? `Nº ${o.code}` : "";
    no.hidden = !o.code;
    $("[data-pp-photo]").innerHTML = o.avatarSvg ?? "";
    $("[data-pp-foot-share]").hidden = o.flights.length === 0;
    $("[data-pp-note]").hidden = true;
    dlg.querySelector<HTMLElement>('[data-pp-tab="mapa"]')!.hidden = o.flights.length === 0;

    const pages = $("[data-pp-view=sellos]");
    if (!o.flights.length) {
      pages.innerHTML = `<div class="pp-page is-empty"><div class="pp-blank" aria-hidden="true"></div>
        <p><strong>Página en blanco.</strong> Pide desde el QR de la barra y aquí cae el sello de tu primer destino.</p>
        <span class="pp-mono pp-muted pp-pno">P. 01</span></div>`;
      return;
    }
    // Lo más reciente primero, 4 sellos por página, como un pasaporte de verdad
    const list = o.flights.map((f, i) => ({ f, i })).reverse();
    let html = "";
    for (let p = 0; p < list.length; p += 4) {
      html += `<div class="pp-page"><ol class="pp-grid">${list.slice(p, p + 4).map(({ f, i }) => stampHtml(f, i)).join("")}</ol>
        <span class="pp-mono pp-muted pp-pno">P. ${String(p / 4 + 1).padStart(2, "0")}</span></div>`;
    }
    pages.innerHTML = html;
    requestAnimationFrame(() => fitSlots(pages));
  }
  function showTab(tab: string) {
    dlg.querySelectorAll<HTMLElement>("[data-pp-tab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.ppTab === tab)));
    dlg.querySelectorAll<HTMLElement>("[data-pp-view]").forEach((v) => (v.hidden = v.dataset.ppView !== tab));
    if (tab === "mapa" && cur && mapFor !== cur) {
      const o = (mapFor = cur);
      import("./vuelos-mapa").then(({ mountFlightsMap }) => {
        mapCtl?.destroy();
        mapCtl = mountFlightsMap($("[data-pp-map]"), o.flights, home, { next: !!o.next, animate: !!o.animate, tall: o.lead === "map" });
      });
    }
  }
  dlg.querySelectorAll<HTMLElement>("[data-pp-tab]").forEach((b) => b.addEventListener("click", () => {
    showTab(b.dataset.ppTab!);
    track("passport_tab", { tab: b.dataset.ppTab });
  }));
  $("[data-pp-close]").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  // Compartir: la misma imagen de "mis vuelos" que ya usaba /pedir; se prepara antes del toque (iOS).
  const shareBtn = $<HTMLButtonElement>("[data-pp-share]");
  const makeBlob = () => (blob ??= import("./compartir-vuelo").then(({ flightImage }) => flightImage({ flights: cur!.flights, name: cur!.name, avatarSvg: cur!.avatarSvg })));
  shareBtn.addEventListener("pointerdown", () => { if (cur?.flights.length) makeBlob(); });
  shareBtn.addEventListener("click", async () => {
    if (!cur?.flights.length) return;
    const note = $("[data-pp-note]");
    shareBtn.disabled = true;
    try {
      const { shareFlight } = await import("./compartir-vuelo");
      const r = await shareFlight(await makeBlob(), cur.flights);
      track("flight_shared", { result: r, source: `passport_${cur.source}` });
      if (r === "saved") { note.textContent = "Imagen guardada: súbela a tus historias y etiqueta a @lattitudecoffee."; note.hidden = false; }
    } catch {
      note.textContent = "No se pudo crear la imagen. Intenta otra vez.";
      note.hidden = false;
    } finally {
      shareBtn.disabled = false;
    }
  });

  return (instance = {
    el: dlg,
    isOpen: () => dlg.open,
    close: () => dlg.close(),
    open(o) {
      if (!cur || cur.flights !== o.flights || cur.name !== o.name || cur.avatarSvg !== o.avatarSvg) blob = null;
      if (cur && (cur.lead === "map") !== (o.lead === "map")) mapFor = null; // otra proporción: se vuelve a dibujar
      cur = o;
      const mapLead = o.lead === "map" && o.flights.length > 0;
      dlg.classList.toggle("pp--map", mapLead);
      paint(o);
      showTab(mapLead ? "mapa" : "sellos");
      if (!dlg.open) dlg.showModal();
      $(".pp-panel").scrollTop = 0;
      track("passport_opened", { source: o.source, flights: o.flights.length, countries: countriesOf(o.flights) });
    },
  });
}
