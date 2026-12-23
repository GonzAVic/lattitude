// Exporta el póster de eventos (carta vertical) desde la ruta local /design-assets/eventos-poster:
// PNG a 300 dpi (2550×3300) y PDF carta para imprenta. Requiere el dev server (astro dev --background).
//
//   PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/eventos-poster/generate.mjs
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const BASE = process.env.BASE_URL || "http://localhost:4321";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || "playwright");

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 3.125 }); // 96 → 300 dpi
await page.goto(`${BASE}/design-assets/eventos-poster`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.locator("#eventos-poster").screenshot({ path: join(HERE, "poster-eventos.png") });
await page.emulateMedia({ media: "print" });
await page.pdf({ path: join(HERE, "poster-eventos.pdf"), width: "8.5in", height: "11in", printBackground: true, pageRanges: "1" });
await browser.close();
console.log("poster-eventos.png, poster-eventos.pdf");
