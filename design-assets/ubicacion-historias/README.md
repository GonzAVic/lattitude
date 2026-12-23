# Historia destacada — Ubicación y horario

`ubicacion.png` (1080×1920) + `portada-ubicacion.png` (ícono para el círculo de la destacada: la mira `Cross`, de coordenadas). Mismo sistema visual que `../menu-historias`.

Fuente editable: `src/pages/design-assets/ubicacion-historia.astro` (gitignorada). Dirección y horario iguales a `location.es` en `src/i18n/content.ts`; el mapa es `/merida-map.svg` (OpenStreetMap, el mismo de Longitude), centrado en la tienda con anillos de 250 m / 500 m / 1 km.

Exportar (con `astro dev --background` corriendo):

    PLAYWRIGHT=<ruta al paquete playwright> node design-assets/ubicacion-historias/generate.mjs
