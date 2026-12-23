// Exporta la cotización de activación de marca (carta, 2 páginas) desde la ruta local /design-assets/cotizacion-activacion
// a PDF, más un PNG por página (300 dpi) para mandar por WhatsApp. Requiere el dev server (astro dev --background).
//
//   PLAYWRIGHT=<ruta al paquete playwright> [CHROMIUM_PATH=<chrome>] node design-assets/cotizacion-activacion/generate.mjs
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const BASE = process.env.BASE_URL || "http://localhost:4321";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || "playwright");

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 3.125 }); // 96 → 300 dpi
// Una variante por número de bebidas (ver getStaticPaths en la página).
for (const variante of ["70", "100"]) {
  await page.emulateMedia({ media: "screen" });
  await page.goto(`${BASE}/design-assets/cotizacion-activacion/${variante}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: "astro-dev-toolbar{display:none!important}" }); // la barra del dev server no va en el PNG
  const name = await page.locator("#cotizacion-p1").getAttribute("data-file");
  for (const p of [1, 2]) await page.locator(`#cotizacion-p${p}`).screenshot({ path: join(HERE, `${name}-p${p}.png`) });
  await page.emulateMedia({ media: "print" });
  await page.pdf({ path: join(HERE, `${name}.pdf`), width: "8.5in", height: "11in", printBackground: true });
  console.log(`${name}.pdf, ${name}-p1.png, ${name}-p2.png`);
}
await browser.close();
