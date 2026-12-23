// Exporta el recibo de pago (carta, 1 página) desde la ruta local /design-assets/recibo-pago
// a PDF y PNG (300 dpi, para mandar por WhatsApp). Requiere el dev server (astro dev --background).
//
//   PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/recibo-pago/generate.mjs
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const BASE = process.env.BASE_URL || "http://localhost:4321";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || "playwright");

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 3.125 }); // 96 → 300 dpi
await page.goto(`${BASE}/design-assets/recibo-pago`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const name = await page.locator("#recibo").getAttribute("data-file");
await page.locator("#recibo").screenshot({ path: join(HERE, `${name}.png`) });
await page.emulateMedia({ media: "print" });
await page.pdf({ path: join(HERE, `${name}.pdf`), width: "8.5in", height: "11in", printBackground: true, pageRanges: "1" });
await browser.close();
console.log(`${name}.pdf, ${name}.png`);
