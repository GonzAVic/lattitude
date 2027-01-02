// Reseñas en Google (2027-01-02). Se piden en momentos en que el cliente ya probó su bebida, y se deja de pedir
// en cuanto abre el enlace de Google. Todo se recuerda en este celular (localStorage), sin base de datos:
// si se borra el navegador, puede volver a salir, y está bien.
export const REVIEW_URL = "https://g.page/r/CXMPF8yzmwHbEBM/review";
const KEY = "lattitude-resena";

type State = { clicked?: string; dismissed?: string };
const read = (): State => { try { return JSON.parse(localStorage.getItem(KEY) ?? "{}") as State; } catch { return {}; } };
const write = (s: State) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };

/** Ya abrió el enlace de Google desde este celular: no se le vuelve a pedir. */
export const reviewOpened = () => !!read().clicked;
export const markReviewOpened = () => write({ ...read(), clicked: new Date().toISOString() });

/** Cerró el aviso de la visita `day` (YYYY-MM-DD): vuelve a salir solo después de una visita más nueva. */
export const dismissedFor = (day: string) => read().dismissed === day;
export const dismissReview = (day: string) => write({ ...read(), dismissed: day });
