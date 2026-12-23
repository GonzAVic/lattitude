# Menú — historias destacadas de Instagram

6 historias 1080×1920 + portada para el círculo de la destacada. Contenido dentro de la zona segura (≈210px arriba, ≈260px abajo libres para la UI de IG).

Mismo orden que /menu (cada sección partida en tramos consecutivos), sin logo ni chip arriba:

1. Con café · Clásicos de espresso (Espresso → Moka) — sym-18, taza vista desde arriba
2. Con café · Fríos, tonics y de la casa (Espresso tonic → Orange tonic) — sym-04, burbujas/hielo
3. Con café · Mezclas y filtrados (Mango lychee tonic → Filtrados) + banda "Nada aquí está por accidente." (sym-08) — sym-05, mezclas
4. Sin café · Ligero y fresco (Agua → Orange refresher) — sym-16, destello
5. Sin café · Matcha, chai y refreshers (Mango lychee refresher → Matcha horchata) — sym-02, botánico
6. Alimentos (sym-14, pan partido) + Extras (sym-12, flecha de cambio)
- `portada.png`: ícono para la destacada "Menú".

Fuente editable: `src/pages/design-assets/menu-historias.astro` (gitignorada). Productos, precios y descripciones salen de `menuSections.es` / `menuExtras.es` en `src/i18n/content.ts`, así que si cambian los precios del sitio basta con volver a exportar.

Exportar (con `astro dev --background` corriendo):

    PLAYWRIGHT=<ruta al paquete playwright> node design-assets/menu-historias/generate.mjs

Los PNG quedan en `png/` (gitignorado).
