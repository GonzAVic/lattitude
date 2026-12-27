// Ticket R5b: genera los sellos de entrada de ticket.html (UNO POR PAÍS) como PNG (a 3×) para el agente de la
// Pi, y una captura de referencia del ticket completo para comparar con lo que dibuja printer-agent/ticket.py.
//
// Los sellos se guardan SIN la fecha ni la ciudad (quedan sus huecos) y con dónde van: el agente escribe la
// fecha del pedido y "CIUDAD · CÓDIGO" del destino con JetBrains Mono. Así un sello sirve para todas las ciudades
// de su país, y los idiomas que no caben en una fuente (japonés, coreano, chino, árabe, griego, hindi, tailandés)
// salen exactos, dibujados por el navegador. Para agregar un país: una línea en STAMPS (ticket.html) y correr esto.
//
//   PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/ticket-58mm/r5b/stamps.mjs
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { mkdirSync, writeFileSync } from "node:fs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../../printer-agent/stamps");
const SCALE = 3;
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || "playwright");

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 600, height: 1400 }, deviceScaleFactor: SCALE });
await page.goto(pathToFileURL(join(HERE, "ticket.html")).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

// renderStamp/STAMPS viven en el script de la página: se llaman con un <script> real (evaluate puede
// correr en un contexto aislado que no los ve) y lo demás se mide en el DOM.
const inPage = (js) => page.addScriptTag({ content: js });
await inPage(`document.body.dataset.stamps = JSON.stringify(STAMPS)`);
const STAMPS = JSON.parse(await page.evaluate(() => document.body.dataset.stamps));
const n = STAMPS.length;
if (new Set(STAMPS.map((s) => s.country)).size !== n) throw new Error("hay dos sellos para el mismo país");
const meta = [];
for (let i = 0; i < n; i++) {
  await inPage(`renderStamp(STAMPS[${i}], 0)`);
  const info = await page.evaluate(() => {
    const box = document.querySelector("#stamp > div");
    const b = box.getBoundingClientRect();
    const slot = (sel) => {
      const e = box.querySelector(sel), r = e.getBoundingClientRect(), cs = getComputedStyle(e);
      const wrap = e.parentElement.getBoundingClientRect();
      e.style.visibility = "hidden"; // el hueco se queda; lo llena el agente
      return { cx: r.left - b.left + r.width / 2, cy: r.top - b.top + r.height / 2, size: parseFloat(cs.fontSize),
        weight: Number(cs.fontWeight), ls: parseFloat(cs.letterSpacing) || 0, maxw: wrap.width - 14 };
    };
    const d = slot(".d"), c = slot(".c");
    return { shape: box.className.replace("s-", ""), w: b.width, h: b.height, d, c };
  });
  const file = `${String(i).padStart(2, "0")}.png`;
  await page.locator("#stamp > div").screenshot({ path: join(OUT, file) });
  const s = STAMPS[i];
  const px = (o) => ({ cx: +(o.cx * SCALE).toFixed(1), cy: +(o.cy * SCALE).toFixed(1), size: o.size * SCALE, weight: o.weight,
    ls: +(o.ls * SCALE).toFixed(2), maxw: +(o.maxw * SCALE).toFixed(1) });
  meta.push({ file, country: s.country, shape: info.shape, fmt: s.fmt, lang: s.lang ?? null, word: s.word, local: s.local,
    date: px(info.d), city: px(info.c) });
}
writeFileSync(join(OUT, "stamps.json"), JSON.stringify({ scale: SCALE, stamps: meta }, null, 2) + "\n");

// Referencia: el ticket tal cual, con el primer sello sin girar (para comparar con ticket.py).
const ref = await browser.newPage({ viewport: { width: 432, height: 1400 }, deviceScaleFactor: 1 });
await ref.goto(pathToFileURL(join(HERE, "ticket.html")).href, { waitUntil: "networkidle" });
await ref.evaluate(() => document.fonts.ready);
await ref.addScriptTag({ content: "renderStamp(STAMPS[0], 0)" });
await ref.locator(".ticket").screenshot({ path: join(HERE, "reference.png") });
await browser.close();
console.log(`${n} sellos (uno por país) en printer-agent/stamps/ + reference.png`);
