// Vuelos de /pedir/ (2026-12-22). Cada pedido es un vuelo: el primero sale de Mérida (MID) y cada día
// nuevo de pedidos sale de donde aterrizó el anterior hacia un aeropuerto nuevo. El ticket impreso lleva
// FROM → TO y "Tus vuelos" los dibuja en el mapa. Lo usan functions/api/pedidos y Pedir.astro.

export type Airport = { code: string; city: string; country: string; lat: number; lon: number };

export const HOME = "MID";

// [IATA, ciudad, país, latitud, longitud]: coordenadas del aeropuerto, 2 decimales.
const LIST: [string, string, string, number, number][] = [
  ["MID", "Mérida", "México", 20.94, -89.66],
  // México, Centro y Sudamérica, Caribe
  ["MEX", "Ciudad de México", "México", 19.44, -99.07],
  ["CUN", "Cancún", "México", 21.04, -86.87],
  ["OAX", "Oaxaca", "México", 17.0, -96.73],
  ["GDL", "Guadalajara", "México", 20.52, -103.31],
  ["MTY", "Monterrey", "México", 25.78, -100.11],
  ["GUA", "Guatemala", "Guatemala", 14.58, -90.53],
  ["SJO", "San José", "Costa Rica", 9.99, -84.2],
  ["PTY", "Panamá", "Panamá", 9.07, -79.38],
  ["HAV", "La Habana", "Cuba", 22.99, -82.41],
  ["SDQ", "Santo Domingo", "Rep. Dominicana", 18.43, -69.67],
  ["SJU", "San Juan", "Puerto Rico", 18.44, -66.0],
  ["BOG", "Bogotá", "Colombia", 4.7, -74.15],
  ["MDE", "Medellín", "Colombia", 6.16, -75.42],
  ["CTG", "Cartagena", "Colombia", 10.44, -75.51],
  ["UIO", "Quito", "Ecuador", -0.13, -78.36],
  ["GPS", "Galápagos", "Ecuador", -0.45, -90.27],
  ["LIM", "Lima", "Perú", -12.02, -77.11],
  ["CUZ", "Cusco", "Perú", -13.54, -71.94],
  ["SCL", "Santiago", "Chile", -33.39, -70.79],
  ["IPC", "Isla de Pascua", "Chile", -27.16, -109.42],
  ["EZE", "Buenos Aires", "Argentina", -34.82, -58.54],
  ["USH", "Ushuaia", "Argentina", -54.84, -68.3],
  ["MVD", "Montevideo", "Uruguay", -34.84, -56.03],
  ["GRU", "São Paulo", "Brasil", -23.43, -46.47],
  ["GIG", "Río de Janeiro", "Brasil", -22.81, -43.25],
  // Norteamérica
  ["JFK", "Nueva York", "Estados Unidos", 40.64, -73.78],
  ["BOS", "Boston", "Estados Unidos", 42.36, -71.01],
  ["MIA", "Miami", "Estados Unidos", 25.79, -80.29],
  ["MSY", "Nueva Orleans", "Estados Unidos", 29.99, -90.26],
  ["AUS", "Austin", "Estados Unidos", 30.19, -97.67],
  ["ORD", "Chicago", "Estados Unidos", 41.97, -87.91],
  ["DEN", "Denver", "Estados Unidos", 39.86, -104.67],
  ["LAX", "Los Ángeles", "Estados Unidos", 33.94, -118.41],
  ["SFO", "San Francisco", "Estados Unidos", 37.62, -122.38],
  ["SEA", "Seattle", "Estados Unidos", 47.45, -122.31],
  ["ANC", "Anchorage", "Estados Unidos", 61.17, -149.99],
  ["HNL", "Honolulu", "Estados Unidos", 21.32, -157.92],
  ["YVR", "Vancouver", "Canadá", 49.19, -123.18],
  ["YYZ", "Toronto", "Canadá", 43.68, -79.63],
  ["YUL", "Montreal", "Canadá", 45.47, -73.74],
  ["GOH", "Nuuk", "Groenlandia", 64.19, -51.68],
  // Europa
  ["KEF", "Reikiavik", "Islandia", 63.99, -22.62],
  ["DUB", "Dublín", "Irlanda", 53.43, -6.25],
  ["EDI", "Edimburgo", "Reino Unido", 55.95, -3.37],
  ["LHR", "Londres", "Reino Unido", 51.47, -0.45],
  ["LIS", "Lisboa", "Portugal", 38.77, -9.13],
  ["OPO", "Oporto", "Portugal", 41.24, -8.68],
  ["MAD", "Madrid", "España", 40.49, -3.57],
  ["BCN", "Barcelona", "España", 41.3, 2.08],
  ["CDG", "París", "Francia", 49.01, 2.55],
  ["BRU", "Bruselas", "Bélgica", 50.9, 4.48],
  ["AMS", "Ámsterdam", "Países Bajos", 52.31, 4.76],
  ["CPH", "Copenhague", "Dinamarca", 55.62, 12.66],
  ["OSL", "Oslo", "Noruega", 60.19, 11.1],
  ["ARN", "Estocolmo", "Suecia", 59.65, 17.92],
  ["HEL", "Helsinki", "Finlandia", 60.32, 24.96],
  ["BER", "Berlín", "Alemania", 52.37, 13.5],
  ["MUC", "Múnich", "Alemania", 48.35, 11.79],
  ["ZRH", "Zúrich", "Suiza", 47.46, 8.55],
  ["VIE", "Viena", "Austria", 48.11, 16.57],
  ["PRG", "Praga", "Chequia", 50.1, 14.26],
  ["WAW", "Varsovia", "Polonia", 52.17, 20.97],
  ["BUD", "Budapest", "Hungría", 47.44, 19.26],
  ["MXP", "Milán", "Italia", 45.63, 8.72],
  ["FCO", "Roma", "Italia", 41.8, 12.25],
  ["NAP", "Nápoles", "Italia", 40.88, 14.29],
  ["DBV", "Dubrovnik", "Croacia", 42.56, 18.27],
  ["ATH", "Atenas", "Grecia", 37.94, 23.94],
  ["IST", "Estambul", "Turquía", 41.26, 28.74],
  // África y Medio Oriente
  ["RAK", "Marrakech", "Marruecos", 31.61, -8.04],
  ["CMN", "Casablanca", "Marruecos", 33.37, -7.59],
  ["DSS", "Dakar", "Senegal", 14.67, -17.07],
  ["LOS", "Lagos", "Nigeria", 6.58, 3.32],
  ["CAI", "El Cairo", "Egipto", 30.12, 31.41],
  ["ADD", "Adís Abeba", "Etiopía", 8.98, 38.8],
  ["NBO", "Nairobi", "Kenia", -1.32, 36.93],
  ["ZNZ", "Zanzíbar", "Tanzania", -6.22, 39.22],
  ["JNB", "Johannesburgo", "Sudáfrica", -26.14, 28.25],
  ["CPT", "Ciudad del Cabo", "Sudáfrica", -33.97, 18.6],
  ["TLV", "Tel Aviv", "Israel", 32.01, 34.89],
  ["AMM", "Amán", "Jordania", 31.72, 35.99],
  ["DOH", "Doha", "Catar", 25.27, 51.61],
  ["DXB", "Dubái", "Emiratos Árabes", 25.25, 55.36],
  // Asia
  ["DEL", "Nueva Delhi", "India", 28.56, 77.1],
  ["BOM", "Bombay", "India", 19.09, 72.87],
  ["KTM", "Katmandú", "Nepal", 27.7, 85.36],
  ["CMB", "Colombo", "Sri Lanka", 7.18, 79.88],
  ["MLE", "Malé", "Maldivas", 4.19, 73.53],
  ["BKK", "Bangkok", "Tailandia", 13.69, 100.75],
  ["HAN", "Hanói", "Vietnam", 21.22, 105.81],
  ["SGN", "Ho Chi Minh", "Vietnam", 10.82, 106.65],
  ["KUL", "Kuala Lumpur", "Malasia", 2.75, 101.71],
  ["SIN", "Singapur", "Singapur", 1.36, 103.99],
  ["CGK", "Yakarta", "Indonesia", -6.13, 106.66],
  ["DPS", "Bali", "Indonesia", -8.75, 115.17],
  ["MNL", "Manila", "Filipinas", 14.51, 121.02],
  ["HKG", "Hong Kong", "China", 22.31, 113.91],
  ["PVG", "Shanghái", "China", 31.14, 121.81],
  ["PEK", "Pekín", "China", 40.08, 116.58],
  ["ULN", "Ulán Bator", "Mongolia", 47.65, 106.82],
  ["TPE", "Taipéi", "Taiwán", 25.08, 121.23],
  ["ICN", "Seúl", "Corea del Sur", 37.46, 126.44],
  ["NRT", "Tokio", "Japón", 35.77, 140.39],
  ["KIX", "Osaka", "Japón", 34.43, 135.24],
  // Oceanía
  ["PER", "Perth", "Australia", -31.94, 115.97],
  ["MEL", "Melbourne", "Australia", -37.67, 144.84],
  ["SYD", "Sídney", "Australia", -33.95, 151.18],
  ["AKL", "Auckland", "Nueva Zelanda", -37.01, 174.79],
  ["ZQN", "Queenstown", "Nueva Zelanda", -45.02, 168.74],
  ["NAN", "Nadi", "Fiyi", -17.76, 177.44],
  ["PPT", "Papeete", "Polinesia Francesa", -17.55, -149.61],
];

export const AIRPORTS: Airport[] = LIST.map(([code, city, country, lat, lon]) => ({ code, city, country, lat, lon }));
const BY_CODE = new Map(AIRPORTS.map((a) => [a.code, a]));
export const airport = (code: string | null | undefined) => (code ? BY_CODE.get(code) : undefined);

/** Distancia en km sobre la Tierra (círculo máximo). */
export function km(a: Airport, b: Airport) {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lon - a.lon) * r) / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)));
}

/**
 * Destino nuevo al azar: ni Mérida ni de donde sale, y de preferencia uno que todavía no visita.
 * `random` en [0, 1) (en el servidor, de crypto).
 */
export function pickDestination(from: string, visited: Iterable<string>, random: number): Airport {
  const seen = new Set(visited);
  const fresh = AIRPORTS.filter((a) => a.code !== HOME && a.code !== from && !seen.has(a.code));
  const pool = fresh.length ? fresh : AIRPORTS.filter((a) => a.code !== HOME && a.code !== from);
  return pool[Math.min(pool.length - 1, Math.floor(random * pool.length))];
}

/** 21.02, -89.57 → 21°01'N 89°34'W (como en el resto de la marca). */
export function coord(lat: number, lon: number) {
  const f = (v: number, pos: string, neg: string) => {
    const a = Math.abs(v), d = Math.floor(a), m = Math.round((a - d) * 60);
    return `${m === 60 ? d + 1 : d}°${String(m === 60 ? 0 : m).padStart(2, "0")}'${v >= 0 ? pos : neg}`;
  };
  return `${f(lat, "N", "S")} ${f(lon, "E", "W")}`;
}
