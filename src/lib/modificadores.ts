// Modificadores de /pedir/ (2026-12-27): temperatura, leche y extras de cada bebida. Un solo lugar para las
// reglas: lo usan la página (qué se puede elegir y el precio) y el servidor (valida y cobra). Los ids de bebida
// son los de CATALOG (src/lib/pedidos.ts): `${sección}--${slug del nombre}`.
//
// Reglas (decididas con Lattitude):
// - Temperatura: solo se elige en las que pueden ser frías o calientes, y no viene preseleccionada (un error
//   aquí es rehacer la bebida). Las que son solo calientes o solo frías no la muestran.
// - Leche: deslactosada por defecto; entera sin costo; avena, coco o almendra +$15. Solo en bebidas con leche.
// - Extras: shot extra en las que llevan café; vainilla sin azúcar en las que llevan café o leche;
//   proteína solo en bebidas FRÍAS con leche. Sin tamaños.
// - Sin opciones (se agregan directo): espresso, filtrados, agua, coca cola, refreshers y alimentos.
// - Leche en americano o cold brew: va en la nota (no es opción).
// - Flat white solo caliente; capuccino frío o caliente.

export type Temp = "caliente" | "frio";
export type Sel = { temp?: Temp; milk?: string; extras: string[] };
type Opt = { id: string; name: string; price: number };

export const TEMPS: Opt[] = [{ id: "caliente", name: "Caliente", price: 0 }, { id: "frio", name: "Frío", price: 0 }];
export const MILKS: Opt[] = [
  { id: "deslactosada", name: "Deslactosada", price: 0 },
  { id: "entera", name: "Entera", price: 0 },
  { id: "avena", name: "Avena", price: 15 },
  { id: "coco", name: "Coco", price: 15 },
  { id: "almendra", name: "Almendra", price: 15 },
];
export const EXTRAS: Opt[] = [
  { id: "shot", name: "Shot extra", price: 20 },
  { id: "vainilla", name: "Vainilla sin azúcar", price: 10 },
  { id: "proteina", name: "Proteína", price: 30 },
];
const DEFAULT_MILK = "deslactosada";

// noShot / noVanilla: excepciones (decididas 2026-12-28): el cold brew no lleva shot extra; los tonics no llevan vainilla.
type Rule = { temp: Temp | "ambas" | null; milk: boolean; coffee: boolean; noShot?: boolean; noVanilla?: boolean };
const r = (temp: Rule["temp"], milk: boolean, coffee: boolean, ex: { noShot?: boolean; noVanilla?: boolean } = {}): Rule =>
  ({ temp, milk, coffee, ...ex });
const RULES: Record<string, Rule> = {
  "con-cafe--americano": r("ambas", false, true),
  "con-cafe--capuccino": r("ambas", true, true),
  "con-cafe--flat-white": r("caliente", true, true),
  "con-cafe--latte": r("ambas", true, true),
  "con-cafe--moka": r("ambas", true, true),
  "con-cafe--espresso-tonic": r("frio", false, true, { noVanilla: true }),
  "con-cafe--cold-brew": r("frio", false, true, { noShot: true }),
  "con-cafe--cold-brew-latte": r("frio", true, true, { noShot: true }),
  "con-cafe--caramel-latte": r("ambas", true, true),
  "con-cafe--dirty-horchata": r("ambas", true, true),
  "con-cafe--orange-tonic": r("frio", false, true, { noVanilla: true }),
  "con-cafe--mango-lychee-tonic": r("frio", false, true, { noVanilla: true }),
  "con-cafe--frutos-rojos-tonic": r("frio", false, true, { noVanilla: true }),
  "con-cafe--dirty-matcha": r("ambas", true, true),
  "con-cafe--dirty-chai-latte": r("ambas", true, true),
  "sin-cafe--te-infusion": r("caliente", false, false),
  "sin-cafe--chocolate": r("ambas", true, false),
  "sin-cafe--london-fog": r("ambas", true, false),
  "sin-cafe--matcha-latte": r("ambas", true, false),
  "sin-cafe--chai-latte": r("ambas", true, false),
  "sin-cafe--matcha-horchata": r("ambas", true, false),
};

const rule = (id: string): Rule | null => RULES[id] ?? null;

/** Temperatura efectiva (la fija de la bebida, o la elegida). */
const tempOf = (id: string, sel: Sel): Temp | undefined => {
  const t = rule(id)?.temp;
  return t === "ambas" ? sel.temp : t ?? undefined;
};

/** Qué se puede elegir en esta bebida (con la temperatura elegida, para la proteína). */
export function choices(id: string, sel: Sel = { extras: [] }) {
  const ru = rule(id);
  if (!ru) return null;
  const extras = EXTRAS.filter((e) =>
    e.id === "shot" ? ru.coffee && !ru.noShot
      : e.id === "vainilla" ? (ru.coffee || ru.milk) && !ru.noVanilla
      : ru.milk && tempOf(id, sel) === "frio");
  return { temps: ru.temp === "ambas" ? TEMPS : [], milks: ru.milk ? MILKS : [], extras };
}

/** ¿Al agregar hay que abrir las opciones? */
export const hasOptions = (id: string) => {
  const c = choices(id, { temp: "frio", extras: [] });
  return !!c && (c.temps.length > 0 || c.milks.length > 0 || c.extras.length > 0);
};

/** Selección inicial: leche base; temperatura sin elegir. */
export const initial = (id: string): Sel => ({ milk: rule(id)?.milk ? DEFAULT_MILK : undefined, extras: [] });

/** ¿Lista para agregar? (en las de "ambas", falta elegir la temperatura). */
export const complete = (id: string, sel: Sel) => rule(id)?.temp !== "ambas" || !!sel.temp;

/** Valida lo que manda el navegador; null si no aplica a esta bebida. Quita extras que ya no apliquen. */
export function clean(id: string, raw: unknown): Sel | null {
  const ru = rule(id);
  const v = (raw ?? {}) as { temp?: unknown; milk?: unknown; extras?: unknown };
  if (!ru) return v && (v.temp || v.milk || (Array.isArray(v.extras) && v.extras.length)) ? null : { extras: [] };
  const sel: Sel = { extras: [] };
  if (ru.temp === "ambas") {
    if (v.temp !== "caliente" && v.temp !== "frio") return null;
    sel.temp = v.temp;
  }
  if (ru.milk) {
    const m = typeof v.milk === "string" ? v.milk : DEFAULT_MILK;
    if (!MILKS.some((o) => o.id === m)) return null;
    sel.milk = m;
  }
  const allowed = choices(id, sel)!.extras.map((e) => e.id);
  const ex = Array.isArray(v.extras) ? v.extras.filter((e): e is string => typeof e === "string") : [];
  if (ex.some((e) => !allowed.includes(e))) return null;
  sel.extras = EXTRAS.map((e) => e.id).filter((e) => ex.includes(e)); // orden fijo, sin repetidos
  return sel;
}

/** Lo que suman las opciones al precio de la bebida. */
export const extraPrice = (sel: Sel) =>
  (MILKS.find((m) => m.id === sel.milk)?.price ?? 0) + sel.extras.reduce((a, e) => a + (EXTRAS.find((x) => x.id === e)?.price ?? 0), 0);

/** Para el pedido, el historial y el ticket: "Frío", "Avena", "+Shot extra". La leche base no se escribe. */
export function labels(id: string, sel: Sel): string[] {
  const out: string[] = [];
  if (rule(id)?.temp === "ambas" && sel.temp) out.push(TEMPS.find((t) => t.id === sel.temp)!.name);
  if (sel.milk && sel.milk !== DEFAULT_MILK) out.push(`Leche ${MILKS.find((m) => m.id === sel.milk)!.name.toLowerCase()}`);
  for (const e of ordered(sel.extras)) out.push(`+${EXTRAS.find((x) => x.id === e)!.name}`);
  return out;
}

/** Extras siempre en el mismo orden (el de EXTRAS), sin importar el orden en que se tocaron. */
const ordered = (ex: string[]) => EXTRAS.map((e) => e.id).filter((e) => ex.includes(e));

/** Clave de una línea del pedido: misma bebida con otras opciones = otra línea. */
export const keyOf = (id: string, sel: Sel) =>
  !rule(id) ? id : [id, sel.temp ?? "", sel.milk ?? "", ordered(sel.extras).join("+")].join("~");

export function parseKey(key: string): { id: string; sel: Sel } {
  const [id, temp, milk, extras] = key.split("~");
  return { id, sel: { temp: (temp || undefined) as Temp | undefined, milk: milk || undefined, extras: extras ? extras.split("+") : [] } };
}
