// Ticket R5b: genera los 16 sellos de pasaporte de ticket.html como PNG (a 3×) para el agente de la Pi,
// y una captura de referencia del ticket completo para comparar con lo que dibuja printer-agent/ticket.py.
//
// Los sellos se guardan SIN la fecha (queda su hueco) y con dónde va: el agente escribe la fecha del pedido
// con JetBrains Mono. Así los idiomas que no caben en una fuente (japonés, coreano, árabe, griego)
// salen exactos, dibujados por el navegador, y la fecha siempre es la del día.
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

// Formato de fecha de cada sello (mismo orden que STAMPS en ticket.html). MON = mes de 3 letras en `lang`.
const FORMATS = [
  ["DD-MM-YYYY"], ["YYYY.MM.DD"], ["DD.MM.YY"], ["DD MON YYYY", "nl"], ["DD.MM.YYYY"], ["DD MON YY", "pt"],
  ["YYYY.MM.DD"], ["DD.MM.YY"], ["DD.MM.YYYY"], ["DD.MM.YYYY"], ["DD.MM.YY"], ["DD MON YYYY", "pt"],
  ["DD MON YY", "es"], ["MON DD YYYY", "en"], ["DD.MM.YYYY"], ["DD MON YYYY", "es"],
];

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 600, height: 1400 }, deviceScaleFactor: SCALE });
await page.goto(pathToFileURL(join(HERE, "ticket.html")).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

// renderStamp/STAMPS viven en el script de la página: se llaman con un <script> real (evaluate puede
// correr en un contexto aislado que no los ve) y lo demás se mide en el DOM.
const inPage = (js) => page.addScriptTag({ content: js });
await inPage(`document.body.dataset.nStamps = STAMPS.length`);
const n = Number(await page.evaluate(() => document.body.dataset.nStamps));
if (n !== FORMATS.length) throw new Error(`ticket.html tiene ${n} sellos y FORMATS ${FORMATS.length}`);
const meta = [];
for (let i = 0; i < n; i++) {
  await inPage(`renderStamp(STAMPS[${i}], 0)`);
  const info = await page.evaluate(() => {
    const box = document.querySelector("#stamp > div");
    const d = box.querySelector(".d");
    const b = box.getBoundingClientRect(), r = d.getBoundingClientRect();
    const cs = getComputedStyle(d);
    d.style.visibility = "hidden"; // el hueco se queda; la fecha la pone el agente
    const shape = box.className.replace("s-", "");
    return { shape, sample: d.textContent, w: b.width, h: b.height, cx: r.left - b.left + r.width / 2, cy: r.top - b.top + r.height / 2, size: parseFloat(cs.fontSize), weight: Number(cs.fontWeight) };
  });
  const file = `${String(i).padStart(2, "0")}.png`;
  await page.locator("#stamp > div").screenshot({ path: join(OUT, file) });
  const [fmt, lang = null] = FORMATS[i];
  meta.push({ file, shape: info.shape, fmt, lang, sample: info.sample,
    date: { cx: +(info.cx * SCALE).toFixed(1), cy: +(info.cy * SCALE).toFixed(1), size: info.size * SCALE, weight: info.weight } });
}
writeFileSync(join(OUT, "stamps.json"), JSON.stringify({ scale: SCALE, stamps: meta }, null, 2) + "\n");

// Referencia: el ticket tal cual, con el primer sello sin girar (para comparar con ticket.py).
const ref = await browser.newPage({ viewport: { width: 432, height: 1400 }, deviceScaleFactor: 1 });
await ref.goto(pathToFileURL(join(HERE, "ticket.html")).href, { waitUntil: "networkidle" });
await ref.evaluate(() => document.fonts.ready);
await ref.addScriptTag({ content: "renderStamp(STAMPS[0], 0)" });
await ref.locator(".ticket").screenshot({ path: join(HERE, "reference.png") });
await browser.close();
console.log(`${n} sellos en printer-agent/stamps/ + reference.png`);
