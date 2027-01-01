// Mapa "Tus vuelos" de /pedir/ (2026-12-22): el mundo en puntos (src/lib/world-dots.ts), en proyección
// equirectangular, con cada vuelo como arco de círculo máximo. Coordenadas del SVG: x = longitud, y = -latitud.
// Se encuadra solo en los vuelos y se puede mover y acercar (mountFlightsMap): mientras se mueve solo cambia el
// viewBox; al soltar se vuelve a dibujar para que el texto y las marcas midan lo mismo en pantalla.
// Las longitudes del recorrido se "desenrollan" (pueden pasar de 180°) para que un vuelo por el Pacífico no cruce
// todo el mapa; los puntos del mundo se repiten a los lados.
import { DOTS } from "../lib/world-dots";
import { HOME, airport, coord, type Airport } from "../lib/aeropuertos";

export type Flight = { day: string; from: Airport; to: Airport };
export type View = { x: number; y: number; w: number; h: number };

const MIN_W = 55;     // grados: encuadre inicial más cerrado que esto no
const PAD = 0.08;     // margen alrededor de los vuelos en el encuadre inicial
const ZOOM_MIN_W = 18, ZOOM_MAX_W = 360; // lo más cerca y lo más lejos al manipular
const TOP = -(DOTS.north + 4), BOTTOM = -(DOTS.south - 4); // límites de y (y = -latitud)

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const aspect = (px: number) => (px < 600 ? 4 / 3 : 1.6); // celular: más alto

// La tierra: un solo path de puntos redondos (tres copias del mundo, para lo desenrollado), una vez.
let landPath = "";
function land() {
  if (landPath) return landPath;
  const cells: [number, number][] = [];
  DOTS.rows.forEach((hex, r) => {
    const lat = DOTS.north - (r + 0.5) * DOTS.step;
    for (let i = 0; i < hex.length; i++) {
      const v = parseInt(hex[i], 16);
      for (let b = 0; b < 4; b++) if (v & (8 >> b)) {
        const c = i * 4 + b;
        if (c < DOTS.cols) cells.push([-180 + (c + 0.5) * DOTS.step, lat]);
      }
    }
  });
  for (const k of [-360, 0, 360]) for (const [lon, lat] of cells) landPath += `M${(lon + k).toFixed(2)} ${(-lat).toFixed(2)}h0`;
  return landPath;
}

/** Puntos del círculo máximo de a a b (longitudes continuas, sin saltos de 360°). */
function arc(a: Airport, b: Airport, n = 48): [number, number][] {
  const r = Math.PI / 180;
  const v = (p: Airport) => [Math.cos(p.lat * r) * Math.cos(p.lon * r), Math.cos(p.lat * r) * Math.sin(p.lon * r), Math.sin(p.lat * r)];
  const A = v(a), B = v(b);
  const d = Math.acos(Math.min(1, Math.max(-1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])));
  const pts: [number, number][] = [];
  let prev = a.lon;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const s = d < 1e-9 ? [1 - t, t] : [Math.sin((1 - t) * d) / Math.sin(d), Math.sin(t * d) / Math.sin(d)];
    const x = s[0] * A[0] + s[1] * B[0], y = s[0] * A[1] + s[1] * B[1], z = s[0] * A[2] + s[1] * B[2];
    let lon = Math.atan2(y, x) / r;
    while (lon - prev > 180) lon -= 360;
    while (lon - prev < -180) lon += 360;
    prev = lon;
    pts.push([lon, Math.atan2(z, Math.hypot(x, y)) / r]);
  }
  return pts;
}

type Model = {
  paths: [number, number][][];
  stops: { a: Airport; x: number; y: number; n: number }[];
  lastCode: string;
  here: { x: number; y: number };
  tease: [number, number] | null;
  teaseDir: number;
};

/** Recorrido continuo: cada arco empieza donde terminó el anterior (en longitud desenrollada). */
function model(flights: Flight[], home: Airport, next: boolean): Model {
  const paths: [number, number][][] = [];
  let shift = 0;
  for (const f of flights) {
    const pts = arc(f.from, f.to).map(([x, y]) => [x + shift, y] as [number, number]);
    paths.push(pts);
    shift = pts[pts.length - 1][0] - f.to.lon;
  }
  // Paradas con su número de escala (00 = de donde salió el primero); si repite aeropuerto, el último.
  const stops = new Map<string, Model["stops"][number]>();
  const first = flights[0]?.from ?? home;
  stops.set(first.code, { a: first, x: first.lon, y: first.lat, n: 0 });
  paths.forEach((p, i) => stops.set(flights[i].to.code, { a: flights[i].to, x: p[p.length - 1][0], y: flights[i].to.lat, n: i + 1 }));
  const lastCode = flights.length ? flights[flights.length - 1].to.code : first.code;
  const here = stops.get(lastCode)!;
  // El siguiente vuelo: una curva corta hacia el lado con más espacio, hacia un "?".
  let tease: [number, number] | null = null, teaseDir = 1;
  if (next) {
    const xs = [...stops.values()].map((s) => s.x);
    const mid = (Math.min(...xs) + Math.max(...xs)) / 2;
    teaseDir = xs.length > 1 ? (here.x >= mid ? 1 : -1) : 1;
    tease = [here.x + teaseDir * 30, Math.max(DOTS.south + 6, Math.min(DOTS.north - 8, here.y + 6))];
  }
  return { paths, stops: [...stops.values()], lastCode, here, tease, teaseDir };
}

const clampView = (v: View): View => {
  const w = Math.min(ZOOM_MAX_W, Math.max(ZOOM_MIN_W, v.w)), h = v.h * (w / v.w);
  const x = Math.min(540 - w, Math.max(-540, v.x + (v.w - w) / 2));
  let y = v.y + (v.h - h) / 2;
  y = h >= BOTTOM - TOP ? (TOP + BOTTOM - h) / 2 : Math.min(BOTTOM - h, Math.max(TOP, y));
  return { x, y, w, h };
};

/** Encuadre inicial: los vuelos (y el "?") con un margen chico. */
function frame(m: Model, px: number, A = aspect(px)): View {
  return fit(m.paths.flat().concat(m.stops.map((s) => [s.x, s.y] as [number, number]), m.tease ? [m.tease] : []), A);
}
/** Un solo vuelo (al tocarlo en la lista). */
const frameLeg = (m: Model, i: number, px: number) => fit(m.paths[i], aspect(px), 0.2); // más margen: caben las etiquetas

function fit(all: [number, number][], A: number, pad = PAD): View {
  const x0 = Math.min(...all.map((p) => p[0])), x1 = Math.max(...all.map((p) => p[0]));
  const y0 = Math.min(...all.map((p) => p[1])), y1 = Math.max(...all.map((p) => p[1]));
  const w = Math.min(360, Math.max(MIN_W, (x1 - x0) * (1 + 2 * pad), (y1 - y0) * (1 + 2 * pad) * A));
  const h = w / A;
  return clampView({ x: (x0 + x1) / 2 - w / 2, y: -(y0 + y1) / 2 - h / 2, w, h });
}

/** El SVG del mapa en la vista `view`. `px` = ancho en pantalla, para que el texto mida lo mismo siempre. */
function render(m: Model, view: View, px: number, focus: number | null = null): string {
  const { x: vx, y: vy, w, h } = view;
  const compact = px < 600;           // celular: sin retícula ni coordenadas
  const u = w / Math.max(240, px);    // 1 px de pantalla en unidades del mapa
  const X = (lon: number) => lon, Y = (lat: number) => -lat;

  // Retícula cada 30° (15° o 10° de cerca), con su etiqueta en el borde.
  let grid = "", labels = "";
  if (!compact) {
    const g = w > 160 ? 30 : w > 60 ? 15 : 10;
    for (let lon = Math.ceil(vx / g) * g; lon <= vx + w; lon += g) {
      const L = ((((lon + 180) % 360) + 360) % 360) - 180;
      grid += `M${lon} ${vy}v${h}`;
      labels += `<text x="${lon + 2 * u}" y="${vy + h - 3 * u}">${Math.abs(L)}°${L === 0 ? "" : L > 0 ? "E" : "W"}</text>`;
    }
    for (let lat = Math.ceil(-(vy + h) / g) * g; lat <= -vy; lat += g) {
      grid += `M${vx} ${-lat}h${w}`;
      labels += `<text x="${vx + 2 * u}" y="${-lat - 2 * u}">${Math.abs(lat)}°${lat === 0 ? "" : lat > 0 ? "N" : "S"}</text>`;
    }
  }

  // Vuelos: los anteriores punteados y más tenues entre más viejos; el último sólido.
  // Cada uno con una flecha a la mitad que dice hacia dónde fue.
  const line = (p: [number, number][]) => p.map(([x, y], i) => `${i ? "L" : "M"}${X(x).toFixed(2)} ${Y(y).toFixed(2)}`).join("");
  const arrow = (p: [number, number][]) => {
    const k = Math.floor(p.length / 2), [ax, ay] = p[k - 1], [bx, by] = p[k + 1];
    const ang = Math.atan2(Y(by) - Y(ay), X(bx) - X(ax)), s = 4.5 * u, x = X(p[k][0]), y = Y(p[k][1]);
    const pt = (a: number) => `${(x + Math.cos(ang + a) * s).toFixed(2)} ${(y + Math.sin(ang + a) * s).toFixed(2)}`;
    return `<path class="vm-arrow" d="M${pt(Math.PI * 0.78)}L${x.toFixed(2)} ${y.toFixed(2)}L${pt(-Math.PI * 0.78)}"/>`;
  };
  const n = m.paths.length;
  const on = (i: number) => (i === focus ? " is-on" : "");
  const routes = m.paths.map((p, i) => (i === n - 1
    // Grosor en unidades del mapa (no non-scaling-stroke): así pathLength sí cuenta y la animación no sale punteada.
    ? `<g class="vm-leg is-last${on(i)}" data-leg="${i}"><path class="vm-last" pathLength="100" style="stroke-width:${(2.2 * u).toFixed(3)}px;vector-effect:none" d="${line(p)}"/>${arrow(p)}</g>`
    : `<g class="vm-leg${on(i)}" data-leg="${i}" opacity="${(0.35 + (0.45 * i) / Math.max(1, n - 2)).toFixed(2)}"><path class="vm-past" d="${line(p)}"/>${arrow(p)}</g>`)).join("");

  // El "?": curva punteada tenue desde donde está.
  let nextSvg = "";
  if (m.tease) {
    const ax = X(m.here.x), ay = Y(m.here.y), bx = X(m.tease[0]), by = Y(m.tease[1]);
    const qx = (ax + bx) / 2, qy = Math.min(ay, by) - Math.hypot(bx - ax, by - ay) * 0.3; // arco hacia arriba, como los vuelos
    nextSvg = `<g class="vm-next"><path d="M${ax} ${ay}Q${qx} ${qy} ${bx} ${by}"/>
      <circle cx="${bx}" cy="${by}" r="${8 * u}"/><text x="${bx}" y="${by + 4 * u}" text-anchor="middle" font-size="${11 * u}">?</text></g>`;
  }

  // Aeropuertos: Mérida con cruz (como la tienda en el resto del sitio), el actual con anillo.
  // Etiquetas: número de escala y código (y las coordenadas del actual y de Mérida, no en celular), en el
  // primer lado libre dentro de la vista. Primero el actual, luego Mérida, luego los demás del más nuevo al más viejo.
  type Box = [number, number, number, number];
  const taken: Box[] = [];
  const hit = (b: Box) => b[0] < vx || b[2] > vx + w || b[1] < vy || b[3] > vy + h || taken.some((t) => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]);
  const order = [...m.stops].sort((p, q) =>
    Number(q.a.code === m.lastCode) - Number(p.a.code === m.lastCode) || Number(q.a.code === HOME) - Number(p.a.code === HOME) || q.n - p.n);
  for (const { x, y } of order) taken.push([X(x) - 4 * u, Y(y) - 4 * u, X(x) + 4 * u, Y(y) + 4 * u]);
  if (m.tease) { const bx = X(m.tease[0]), by = Y(m.tease[1]); taken.push([bx - 9 * u, by - 9 * u, bx + 9 * u, by + 9 * u]); }
  const big = 11 * u, small = 8 * u, cw = 0.62; // ancho de una letra mono ≈ 0.62 em
  const marks = order.map(({ a, x, y, n: k }) => {
    const px0 = X(x), py = Y(y), r = 2.6 * u;
    const isHere = a.code === m.lastCode, isHome = a.code === HOME;
    const num = n ? `${String(k).padStart(2, "0")} ` : "";
    const sub = (isHere || isHome) && !compact ? coord(a.lat, a.lon) : "";
    const tw = Math.max((num.length + a.code.length) * big * cw, sub.length * small * cw), th = big + (sub ? small + 2 * u : 0);
    let label = "";
    // La etiqueta del actual va del lado contrario al "?", para no taparlo.
    const sides = isHere && m.tease && m.teaseDir > 0 ? [[-1, -1], [-1, 1], [1, 1], [1, -1]] : [[1, -1], [-1, -1], [1, 1], [-1, 1]];
    for (const [dx, dy] of sides) {
      const x0 = dx > 0 ? px0 + 7 * u : px0 - 7 * u - tw;
      const y0 = dy < 0 ? py - 4 * u - th : py + 4 * u;
      const b: Box = [x0, y0, x0 + tw, y0 + th];
      if (hit(b)) continue;
      taken.push(b);
      label = `<text x="${x0}" y="${y0 + big * 0.82}" class="vm-code" font-size="${big}">${num ? `<tspan class="vm-n">${num}</tspan>` : ""}${esc(a.code)}</text>`
        + (sub ? `<text x="${x0}" y="${y0 + big + 2 * u + small * 0.82}" font-size="${small}">${esc(sub)}</text>` : "");
      break;
    }
    return `<g class="${isHere ? "vm-stop is-here" : isHome ? "vm-stop is-home" : "vm-stop"}">
      ${isHere ? `<circle cx="${px0}" cy="${py}" r="${r * 3}" class="vm-ring"/>` : ""}
      ${isHome ? `<path class="vm-cross" d="M${px0 - r * 2.6} ${py}h${r * 5.2}M${px0} ${py - r * 2.6}v${r * 5.2}"/>` : ""}
      <circle cx="${px0}" cy="${py}" r="${r}"/>${label}
    </g>`;
  }).join("");

  return `<svg class="vm-svg${focus === null ? "" : " has-focus"}" viewBox="${vx.toFixed(3)} ${vy.toFixed(3)} ${w.toFixed(3)} ${h.toFixed(3)}" role="img" aria-label="Mapa de tus vuelos">
    ${grid ? `<path class="vm-grid" d="${grid}"/>` : ""}
    <path class="vm-land" d="${land()}" stroke-width="${Math.min(DOTS.step * 0.5, 3.4 * u).toFixed(3)}"/>
    ${labels ? `<g class="vm-labels" font-size="${9 * u}">${labels}</g>` : ""}
    ${routes}
    ${nextSvg}
    ${marks}
  </svg>`;
}

/** El SVG estático (encuadre inicial), sin manipular. */
export function flightsMap(flights: Flight[], home: Airport, { px = 360, next = false }: { px?: number; next?: boolean } = {}) {
  const m = model(flights, home, next);
  return render(m, frame(m, px), px);
}

/**
 * Mapa manipulable dentro de `el`: arrastrar para mover; pellizcar, la rueda o los botones + y − para acercar;
 * ⟲ regresa al encuadre inicial. `animate`: dibujar el último vuelo con animación (solo la primera vez).
 */
export function mountFlightsMap(el: HTMLElement, flights: Flight[], home: Airport, { next = false, animate = false, tall = false } = {}) {
  const m = model(flights, home, next);
  // `tall`: el mapa como protagonista (pasaporte en /pedir): cuadrado en el celular.
  const asp = (w: number) => (tall ? (w < 600 ? 1 : 1.3) : aspect(w));
  el.innerHTML = `<div class="vm-stage" data-vm-stage></div>
    <div class="vm-ctrl">
      <button type="button" data-vm-zoom="in" aria-label="Acercar">+</button>
      <button type="button" data-vm-zoom="out" aria-label="Alejar">−</button>
      <button type="button" data-vm-reset aria-label="Volver a mis vuelos" hidden>⟲</button>
    </div>`;
  const stage = el.querySelector<HTMLElement>("[data-vm-stage]")!;
  const reset = el.querySelector<HTMLButtonElement>("[data-vm-reset]")!;
  let px = stage.clientWidth || 360;
  const home$ = () => frame(m, px, asp(px));
  let view = home$();
  let moved = false;
  let svg: SVGSVGElement | null = null;

  el.classList.toggle("is-drawn", !animate);
  let focus: number | null = null;
  const draw = () => {
    stage.innerHTML = render(m, view, px, focus);
    svg = stage.querySelector("svg");
    reset.hidden = !moved;
  };
  const setBox = () => svg?.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
  let settle = 0;
  const later = () => { clearTimeout(settle); settle = window.setTimeout(draw, 140); };
  draw();
  if (animate) setTimeout(() => el.classList.add("is-drawn"), 2200); // después, al redibujar ya no se anima

  /** Acercar por `f` (<1 = acercar) alrededor del punto (ox, oy) de la pantalla, en px dentro del mapa. */
  const zoom = (f: number, ox = stage.clientWidth / 2, oy = stage.clientHeight / 2) => {
    const s = view.w / stage.clientWidth;
    const wx = view.x + ox * s, wy = view.y + oy * s;
    const w = view.w * f, h = view.h * f;
    view = clampView({ x: wx - (ox / stage.clientWidth) * w, y: wy - (oy / stage.clientHeight) * h, w, h });
    moved = true;
  };

  // Punteros: uno mueve, dos pellizcan.
  const pts = new Map<number, { x: number; y: number }>();
  let last: { cx: number; cy: number; d: number } | null = null;
  const sample = () => {
    const p = [...pts.values()];
    const cx = p.reduce((a, q) => a + q.x, 0) / p.length, cy = p.reduce((a, q) => a + q.y, 0) / p.length;
    return { cx, cy, d: p.length > 1 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0 };
  };
  const local = (e: PointerEvent) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  stage.addEventListener("pointerdown", (e) => {
    stage.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, local(e));
    last = sample();
    el.classList.add("is-grabbing");
  });
  stage.addEventListener("pointermove", (e) => {
    if (!pts.has(e.pointerId) || !last) return;
    pts.set(e.pointerId, local(e));
    const now = sample();
    if (now.d && last.d) zoom(last.d / now.d, now.cx, now.cy);
    const s = view.w / stage.clientWidth;
    view = clampView({ ...view, x: view.x - (now.cx - last.cx) * s, y: view.y - (now.cy - last.cy) * s });
    if (now.cx !== last.cx || now.cy !== last.cy) moved = true;
    last = now;
    setBox();
  });
  const up = (e: PointerEvent) => {
    if (!pts.delete(e.pointerId)) return;
    last = pts.size ? sample() : null;
    if (!pts.size) { el.classList.remove("is-grabbing"); draw(); }
  };
  stage.addEventListener("pointerup", up);
  stage.addEventListener("pointercancel", up);
  stage.addEventListener("wheel", (e) => {
    e.preventDefault();
    const r = stage.getBoundingClientRect();
    zoom(Math.exp(Math.max(-1, Math.min(1, e.deltaY / 300))), e.clientX - r.left, e.clientY - r.top);
    setBox();
    later();
  }, { passive: false });
  stage.addEventListener("dblclick", (e) => { const r = stage.getBoundingClientRect(); zoom(0.5, e.clientX - r.left, e.clientY - r.top); draw(); });
  el.querySelectorAll<HTMLButtonElement>("[data-vm-zoom]").forEach((b) => b.addEventListener("click", () => {
    zoom(b.dataset.vmZoom === "in" ? 0.6 : 1 / 0.6);
    draw();
  }));
  reset.addEventListener("click", () => { moved = false; focus = null; view = home$(); draw(); });

  // Si cambia el ancho (girar el celular), se reencuadra con la nueva proporción.
  const ro = new ResizeObserver(() => {
    const w = stage.clientWidth;
    if (!w || Math.abs(w - px) < 20) return;
    const A = asp(w);
    px = w;
    view = moved ? clampView({ ...view, h: view.w / A }) : home$();
    draw();
  });
  ro.observe(stage);
  return {
    destroy: () => ro.disconnect(),
    /** Resaltar un vuelo (índice en `flights`) y encuadrarlo; null = volver a todos. */
    focus(i: number | null) {
      focus = i !== null && m.paths[i] ? i : null;
      moved = focus !== null;
      view = focus === null ? home$() : frameLeg(m, focus, px);
      el.classList.add("is-drawn");
      draw();
    },
  };
}

/**
 * El mapa como SVG suelto (con su estilo adentro) para dibujarlo en un <canvas>: la imagen para compartir.
 * `scale`: cuántas veces más grande que en pantalla (texto, líneas y marcas).
 */
export function flightsMapImage(flights: Flight[], home: Airport, { width = 1080, height = 600, scale = 2.4 } = {}) {
  const m = model(flights, home, false);
  const px = width / scale;
  const s = scale, ink = "#0a0a0a";
  const css = `.vm-land{fill:none;stroke:${ink};stroke-linecap:round;opacity:.42}
    .vm-past{fill:none;stroke:${ink};stroke-width:${1.3 * s}px;vector-effect:non-scaling-stroke;stroke-dasharray:${3 * s} ${4 * s}}
    .vm-last{fill:none;stroke:${ink};stroke-width:${2.4 * s}px;vector-effect:non-scaling-stroke;stroke-linecap:round}
    .vm-arrow{fill:none;stroke:${ink};stroke-width:${1.5 * s}px;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}
    .is-last .vm-arrow{stroke-width:${2.4 * s}px}
    .vm-stop circle{fill:${ink}}
    .vm-ring{fill:none!important;stroke:${ink};stroke-width:${1.2 * s}px;vector-effect:non-scaling-stroke}
    .vm-cross{stroke:${ink};stroke-width:${s}px;vector-effect:non-scaling-stroke}
    text{fill:${ink};font-family:Menlo,ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.04em}
    .vm-code{font-weight:700}.vm-n{font-weight:400;opacity:.55}`;
  return render(m, frame(m, px, width / height), px)
    .replace('<svg class="vm-svg"', `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice"`)
    .replace(">", `><style>${css}</style>`);
}

// --- Pantalla de salidas (/salidas/): los vuelos de todos, cada uno por su lado (no es un recorrido).
export type LiveLeg = { id: number; from: Airport; to: Airport; today: boolean };
/** Todo el mundo habitado: de 168°W a 192°E (Nueva Zelanda entra), de 78°N a 56°S. */
export const LIVE_VIEW: View = { x: -168, y: -78, w: 360, h: 134 };

/** El mapa de salidas. `fresh`: ids de los vuelos que acaban de salir (se dibujan con animación). */
export function liveMapSvg(legs: LiveLeg[], { px = 1200, fresh = new Set<number>() }: { px?: number; fresh?: Set<number> } = {}) {
  const { x: vx, y: vy, w, h } = LIVE_VIEW;
  const u = w / px;
  const inView = (lon: number) => { while (lon < vx) lon += 360; while (lon > vx + w) lon -= 360; return lon; };
  const line = (p: [number, number][], k: number) => p.map(([x, y], i) => `${i ? "L" : "M"}${(x + k).toFixed(2)} ${(-y).toFixed(2)}`).join("");

  // Los de días anteriores primero (abajo), luego los de hoy, los nuevos encima de todo.
  const order = [...legs].sort((a, b) => Number(a.today) - Number(b.today) || Number(fresh.has(a.id)) - Number(fresh.has(b.id)) || a.id - b.id);
  const routes = order.map((l) => {
    const p = arc(l.from, l.to);
    const xs = p.map((q) => q[0]);
    const lo = Math.min(...xs), hi = Math.max(...xs);
    const cls = fresh.has(l.id) ? "lv-leg is-new" : l.today ? "lv-leg is-today" : "lv-leg is-old";
    const d = [-360, 0, 360].filter((k) => hi + k > vx && lo + k < vx + w).map((k) => line(p, k)).join("");
    const anim = fresh.has(l.id) ? `pathLength="100" style="stroke-width:${(3 * u).toFixed(3)}px;vector-effect:none"` : "";
    return `<path class="${cls}" data-id="${l.id}" ${anim} d="${d}"/>`;
  }).join("");

  // Aeropuertos: punto en cada extremo; código en los destinos de hoy (los más nuevos primero) y en Mérida.
  const dots = new Map<string, { a: Airport; today: boolean }>();
  for (const l of legs) for (const a of [l.from, l.to]) {
    const prev = dots.get(a.code);
    dots.set(a.code, { a, today: (prev?.today ?? false) || l.today });
  }
  const dotSvg = [...dots.values()].map(({ a, today }) =>
    `<circle class="${today ? "lv-dot is-today" : "lv-dot"}" cx="${inView(a.lon).toFixed(2)}" cy="${-a.lat}" r="${(today ? 3 : 2) * u}"/>`).join("");

  type Box = [number, number, number, number];
  const taken: Box[] = [];
  const hit = (b: Box) => b[0] < vx || b[2] > vx + w || b[1] < vy || b[3] > vy + h || taken.some((t) => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]);
  for (const { a } of dots.values()) { const x = inView(a.lon), y = -a.lat; taken.push([x - 3 * u, y - 3 * u, x + 3 * u, y + 3 * u]); }
  const named: Airport[] = [];
  const home = [...dots.values()].find((d) => d.a.code === HOME)?.a;
  if (home) named.push(home);
  for (const l of [...legs].filter((l) => l.today).sort((a, b) => Number(fresh.has(b.id)) - Number(fresh.has(a.id)) || b.id - a.id))
    if (!named.some((a) => a.code === l.to.code) && named.length < 14) named.push(l.to);
  const fs = 13 * u, tw = (s: string) => s.length * fs * 0.62;
  const labels = named.map((a) => {
    const x = inView(a.lon), y = -a.lat;
    for (const [dx, dy] of [[1, -1], [-1, -1], [1, 1], [-1, 1]]) {
      const x0 = dx > 0 ? x + 6 * u : x - 6 * u - tw(a.code);
      const y0 = dy < 0 ? y - 3 * u - fs : y + 3 * u;
      const b: Box = [x0, y0, x0 + tw(a.code), y0 + fs];
      if (hit(b)) continue;
      taken.push(b);
      return `<text class="lv-code${a.code === HOME ? " is-home" : ""}" x="${x0.toFixed(2)}" y="${(y0 + fs * 0.82).toFixed(2)}" font-size="${fs.toFixed(3)}">${esc(a.code)}</text>`;
    }
    return "";
  }).join("");

  // Mérida con cruz, como en el resto del sitio.
  const H = airport(HOME)!, hx = inView(H.lon), hy = -H.lat, r = 7 * u;
  return `<svg class="lv-svg" viewBox="${vx} ${vy} ${w} ${h}" role="img" aria-label="Mapa de los vuelos de hoy desde Lattitude">
    <path class="lv-land" d="${land()}" stroke-width="${Math.min(DOTS.step * 0.5, 3.4 * u).toFixed(3)}"/>
    ${routes}${dotSvg}
    <path class="lv-cross" d="M${hx - r} ${hy}h${2 * r}M${hx} ${hy - r}v${2 * r}"/>
    ${labels}
  </svg>`;
}
