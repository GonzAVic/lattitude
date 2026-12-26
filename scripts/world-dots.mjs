// Genera src/lib/world-dots.ts: el mapa del mundo en puntos (mapa de vuelos de /pedir/).
// Fuente: Natural Earth 1:110m land (dominio público), descargado aparte:
//   curl -sSL -o land.geojson https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson
//   node scripts/world-dots.mjs land.geojson
// Rejilla equirectangular de STEP grados, de NORTH a SOUTH (sin la Antártida); cada fila en hex, 1 bit por celda.
import fs from "node:fs";

const STEP = 1.5, NORTH = 84, SOUTH = -57;
const geo = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const polys = geo.features.flatMap((f) => (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates));

const inRing = (x, y, ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const land = (x, y) => polys.some(([outer, ...holes]) => inRing(x, y, outer) && !holes.some((h) => inRing(x, y, h)));

const cols = Math.round(360 / STEP), rows = Math.round((NORTH - SOUTH) / STEP);
const out = [];
let n = 0;
for (let r = 0; r < rows; r++) {
  const lat = NORTH - (r + 0.5) * STEP;
  let bits = "";
  for (let c = 0; c < cols; c++) {
    const on = land(-180 + (c + 0.5) * STEP, lat);
    bits += on ? "1" : "0";
    n += on;
  }
  out.push(bits.padEnd(Math.ceil(cols / 4) * 4, "0").match(/.{4}/g).map((b) => parseInt(b, 2).toString(16)).join(""));
}
fs.writeFileSync(
  new URL("../src/lib/world-dots.ts", import.meta.url),
  `// Generado por scripts/world-dots.mjs (Natural Earth 1:110m land, dominio público). No editar a mano.
// Rejilla equirectangular: celda de ${STEP}°, filas de ${NORTH}°N a ${SOUTH}°, columnas de 180°W a 180°E; 1 bit = tierra.
export const DOTS = { step: ${STEP}, north: ${NORTH}, south: ${SOUTH}, cols: ${cols}, rows: [
${out.map((r) => `  "${r}",`).join("\n")}
] };
`,
);
console.log(`${cols}×${rows}, ${n} puntos de tierra`);
