// Tablero de salidas (2026-12-23): letras que giran hasta quedar en su lugar, como en los aeropuertos.
// Lo usan la confirmación de /pedir/ (el destino del día) y /salidas/ (la pantalla de la barra).
// Cada letra es un <span class="fl-c">; el estilo de las fichas lo pone cada página.

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/** Mayúsculas sin acentos (las fichas solo tienen A–Z, 0–9 y algunos signos). */
export const flapText = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

const reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Escribe `text` en `el` con fichas que giran. Cada letra se detiene un poco después de la anterior.
 * `delay`: ms antes de empezar. Resuelve cuando todas quedaron quietas.
 */
export function flap(el: HTMLElement, text: string, { steps = 8, stagger = 2, tick = 55, delay = 0 } = {}): Promise<void> {
  const t = flapText(text);
  el.innerHTML = "";
  el.style.setProperty("--n", String(t.length));
  el.setAttribute("aria-label", text);
  const cells = [...t].map((ch) => {
    const c = document.createElement("span");
    c.className = ch === " " ? "fl-c is-space" : "fl-c";
    c.setAttribute("aria-hidden", "true");
    c.textContent = ch === " " ? " " : CHARS[Math.floor(Math.random() * CHARS.length)];
    el.append(c);
    return c;
  });
  if (reduced()) {
    cells.forEach((c, i) => { c.textContent = t[i] === " " ? " " : t[i]; c.classList.add("is-set"); });
    return Promise.resolve();
  }
  return new Promise((done) => {
    let n = 0;
    const run = () => {
      n++;
      let moving = 0;
      cells.forEach((c, i) => {
        if (t[i] === " ") return;
        if (n >= steps + i * stagger) { c.textContent = t[i]; c.classList.add("is-set"); c.classList.remove("is-flip"); return; }
        moving++;
        c.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
        c.classList.toggle("is-flip");
      });
      if (moving) setTimeout(run, tick); else done();
    };
    setTimeout(run, delay);
  });
}
