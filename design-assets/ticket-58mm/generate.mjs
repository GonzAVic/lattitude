// Exporta los 3 tickets de /design-assets/ticket-58mm como PNG de 1 bit a 384 px de ancho
// (= 48 mm imprimibles de un rollo de 58 mm a 203 dpi; 1 px = 1 punto de la impresora),
// más preview-tickets.png con los tres lado a lado. Requiere el dev server (astro dev --background).
//
//   PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/ticket-58mm/generate.mjs
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE0 = dirname(fileURLToPath(import.meta.url));
// RONDA=3 node generate.mjs → guarda en ronda-3/ (cada ronda de diseño queda en su carpeta).
const HERE = process.env.RONDA ? join(HERE0, `ronda-${process.env.RONDA}`) : HERE0;
mkdirSync(HERE, { recursive: true });
const BASE = process.env.BASE_URL || "http://localhost:4321";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || "playwright");

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1400, height: 1400 }, deviceScaleFactor: 1 });
await page.goto(`${BASE}/design-assets/ticket-58mm`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({ content: "astro-dev-toolbar{display:none!important}" });

// Umbral a blanco y negro puro: la impresora térmica no tiene grises.
const toOneBit = (b64) => page.evaluate(async (src) => {
  const img = new Image();
  img.src = "data:image/png;base64," + src;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.width; c.height = img.height;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const d = ctx.getImageData(0, 0, c.width, c.height);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = 0.299 * d.data[i] + 0.587 * d.data[i + 1] + 0.114 * d.data[i + 2] < 150 ? 0 : 255;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255;
  }
  ctx.putImageData(d, 0, 0);
  return c.toDataURL("image/png");
}, b64);

for (const v of ["v1", "v2", "v3"]) {
  const shot = await page.locator(`#ticket-${v}`).screenshot();
  const url = await toOneBit(shot.toString("base64"));
  writeFileSync(join(HERE, `ticket-${v}.png`), Buffer.from(url.split(",")[1], "base64"));
  // En el preview se ve el PNG de 1 bit, tal como sale de la impresora.
  await page.evaluate(([id, u]) => {
    const el = document.getElementById(id);
    el.outerHTML = `<img id="${id}" src="${u}" style="display:block;width:384px;image-rendering:pixelated">`;
  }, [`ticket-${v}`, url]);
  console.log(`ticket-${v}.png`);
}
await page.waitForTimeout(200);
await page.locator("#sheet").screenshot({ path: join(HERE, "preview-tickets.png") });
await browser.close();
console.log("preview-tickets.png");
