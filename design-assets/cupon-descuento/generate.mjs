// Exporta la hoja de cupones de 10% (carta vertical) desde la ruta local /design-assets/cupon-descuento:
// PDF carta de 2 páginas (frente y reverso) y PNGs a 300 dpi (2550×3300). Requiere el dev server (astro dev --background).
//
//   PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/cupon-descuento/generate.mjs
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const BASE = process.env.BASE_URL || "http://localhost:4321";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || "playwright");

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 3.125 }); // 96 → 300 dpi
await page.goto(`${BASE}/design-assets/cupon-descuento`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({ content: "astro-dev-toolbar{display:none!important}" });
await page.locator("#cupones").screenshot({ path: join(HERE, "cupones-10.png") });
await page.locator("#reverso").screenshot({ path: join(HERE, "cupones-10-reverso.png") });
await page.emulateMedia({ media: "print" });
await page.pdf({ path: join(HERE, "cupones-10.pdf"), width: "8.5in", height: "11in", printBackground: true, pageRanges: "1-2" }); // página 1 frente, página 2 reverso
await browser.close();
console.log("cupones-10.png, cupones-10-reverso.png, cupones-10.pdf");
