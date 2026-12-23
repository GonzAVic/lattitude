// Exporta el historia de ubicación y horario (1080×1920 PNG) desde la ruta local
// /design-assets/ubicacion-historia. Requiere el dev server corriendo (astro dev --background).
//
//   PLAYWRIGHT=<ruta al paquete playwright> node design-assets/ubicacion-historias/generate.mjs
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "png");
const BASE = process.env.BASE_URL || "http://localhost:4321";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || "playwright");

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1300, height: 2100 } });
await page.goto(`${BASE}/design-assets/ubicacion-historia`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
for (const el of await page.$$("section.story")) {
  const id = await el.getAttribute("id");
  await el.screenshot({ path: join(OUT, `${id}.png`) });
  console.log(`${id}.png`);
}
await browser.close();
