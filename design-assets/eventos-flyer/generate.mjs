// Exporta el flyer de eventos (carta vertical) desde la ruta local /design-assets/eventos-flyer:
// PNG a 300 dpi (2550×3300) y PDF carta para imprenta. Requiere el dev server (astro dev --background).
//
//   PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/eventos-flyer/generate.mjs
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const BASE = process.env.BASE_URL || "http://localhost:4321";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || "playwright");

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 3.125 }); // 96 → 300 dpi
await page.goto(`${BASE}/design-assets/eventos-flyer`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.locator("#eventos-flyer").screenshot({ path: join(HERE, "flyer-eventos.png") });
await page.emulateMedia({ media: "print" });
await page.pdf({ path: join(HERE, "flyer-eventos.pdf"), width: "8.5in", height: "11in", printBackground: true, pageRanges: "1" });
await browser.close();
console.log("flyer-eventos.png, flyer-eventos.pdf");
