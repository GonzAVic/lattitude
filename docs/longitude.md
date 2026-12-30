# Longitude: cómo recrearlo

**Estado:** eliminado del sitio el 2026-12-30. Ya estaba oculto desde el 2026-12-02 (commit `fe30b38`) y nadie lo usó en los 30 días anteriores (0 eventos `longitude_order_started`).

**Último commit con todo el código:** `63f31fd`. Restaurarlo tal cual:

```sh
git checkout 63f31fd -- \
  src/components/LongitudePage.astro src/components/LongitudeOrder.astro src/components/LongitudeMap.astro \
  src/pages/_longitude.astro src/pages/en/_longitude.astro src/pages/longitude/tienda.astro \
  src/lib/longitude-rules.ts src/lib/longitude-server.ts \
  functions/api/longitude/
```

Después de restaurar:
- Recupera los textos `longitude`, `longitudeDrinks`, `longitudeMenu` y `longitudeOrder` de `src/i18n/content.ts` en ese commit, junto con las claves `nav.longitude`.
- Recupera los estilos "LONGITUDE PAGE" y "LONGITUDE MAP + SPLIT HERO" de `src/styles/global.css`.
- `src/lib/longitude-server.ts` y `longitude-rules.ts` se reemplazaron por `src/lib/server.ts` (json, sameOrigin, sameSecret, tipos de D1) y `src/lib/merida.ts` (TZ, nowMerida). Al restaurar, cambia sus imports o déjalos convivir.
- Para publicar la página, renombra `_longitude.astro` a `longitude.astro` (es y en) y quita las redirecciones `/longitude` de `astro.config.mjs`. También agrega `"/longitude": "longitude"` a `PAGE_TYPES` en `BaseLayout.astro`, y vuelve a ocultar en `ReviewButton.astro` el botón de reseña para `data-page-type="longitude"`.

## Qué era

**"Longitude by Lattitude":** entrega directa sin apps de reparto. El cliente arma su pedido en la página y elige día y hora. El pedido se manda por WhatsApp. Llegamos a su ubicación en Mérida y preparamos las bebidas ahí, al precio de barra.

Concepto de marca: la *latitud* es la tienda (el punto fijo) y la *longitud* es hasta dónde va el café.

## Piezas

| Pieza | Qué hacía |
|---|---|
| `/longitude/` (es y en) | Página de venta: hero partido con mapa interactivo de Mérida, concepto, "cómo funciona" en 3 pasos, tabla contra las apps, bebidas destacadas y armador de pedido |
| `LongitudeMap.astro` | Mapa fijo del norte de Mérida (OpenStreetMap, pre-renderizado en `/merida-map.svg`, que sigue en `public/` porque lo usa un design-asset). El puntero lee la lat/long real; tiene un "tour" automático |
| `LongitudeOrder.astro` | Menú de Longitude con botones de agregar, datos del pasajero (nombre, teléfono, destino), día y hora, y un pase de abordar en vivo que hace de recibo. "Enviar" abre `wa.me` con el pedido escrito. El carrito vive en localStorage |
| `/longitude/tienda/` | Página interna de la tienda (sin enlaces, noindex): ver reservas de los próximos días, cancelar, cerrar una hora o un día entero. Pide la llave `ADMIN_KEY` |
| `GET /api/longitude/slots?token=` | Horas ocupadas de hoy a `DAYS_AHEAD` |
| `POST /api/longitude/reserve` | Aparta una hora (token por pedido: reenviar actualiza la misma reserva; DELETE la libera). Respuestas 409 `taken`, 429 `phone_limit`/`rate` |
| `GET/POST /api/longitude/admin` | Lado de la tienda, con el encabezado `X-Admin-Key` |

## Reglas (`longitude-rules.ts`)

- Horario: inicios de 10:00 a 16:00, cada 30 min. Cada entrega dura 60 min (las que se enciman chocan).
- Se pide con al menos 1 h de anticipación, de lunes a sábado, hasta 10 días adelante.
- Mínimo 5 bebidas (los alimentos no cuentan).
- Capacidad: 1 entrega a la vez.
- Máximo 2 reservas activas por teléfono.
- Zona horaria: `America/Merida`.

## Datos

- **Tabla `reservations`** en la D1 `longitude-reservas` (migración `migrations/longitude/0001_reservations.sql`). **Se dejó tal cual:** la base de datos y su carpeta de migraciones las usan también los pedidos de `/pedir` (tabla `orders`), así que no se renombra ni se borra.
- **Secreto `ADMIN_KEY`** en Cloudflare (Pages → lattitude-astro → variables y secretos): es la contraseña de la página de reservas `/longitude/tienda/`. Solo la usaba `/api/longitude/admin`, que compara el encabezado `X-Admin-Key` contra ella. **Se dejó guardada a propósito (decisión del dueño, 2026-12-30)** para reusarla si se retoma Longitude. Hoy nada del sitio la lee; la impresora usa su propia llave (`PRINTER_TOKEN`). No la borres sin preguntar.
- **Eventos de Mixpanel:** `longitude_order_started`, `longitude_order_sent`, `longitude_order_soon_shown`, `longitude_slot_taken`, `longitude_reserve_failed`.

## Qué se reutiliza en /pedir

El pase de abordar (`.lg-pass*`, en `global.css`, sección "BOARDING PASS") nació en Longitude y se quedó porque lo usa el drawer "Ver pedido" de `/pedir`.
