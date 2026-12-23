# Identidad de marca — Lattitude Coffee

Extraída del código del sitio (lattitudecoffee.mx) el 24 de noviembre de 2026: variables `:root` y estilos de `src/styles/global.css`, fuentes de `src/layouts/BaseLayout.astro`, logos en `public/` y textos de todas las páginas (`src/i18n/content.ts`). Lo que no sale del código va marcado como **inferido**.

Para usarla en diseños de redes, tarjetas de lealtad, correos e impresos.

---

## 1. Personalidad (resumen)

Lattitude es una cafetería de especialidad que se presenta como **herramienta, no como escaparate**: café, matcha y un espacio pensados para gente que está haciendo algo.

- **Qué la hace distinta:** todo gira en torno a las coordenadas y el movimiento. El nombre sale de latte → latitud, y eso se vuelve grados, etiquetas tipo instrumento, reglas y miras. "Nada aquí está por accidente" es su filtro real.
- **Qué transmite:** calma segura, orden y precisión, con humor seco ("Sin más explicación."). Se siente editorial y técnica, como una revista de diseño o un tablero de vuelo, no como una cafetería acogedora y rústica.
- **Lo visual:** blanco y negro con un solo tono hueso, Inter en negritas enormes y apretadas, texto monoespaciado en mayúsculas para los datos, mucho aire y filetes finos. Fotos naturales y reales, con objetos de marca.

**Lo que haría que un diseño "no se sienta" Lattitude:**

- meter colores de acento (café, verde, naranja) o degradados;
- tipografías script, serif decorativas o redondeadas "amigables";
- texturas de madera, granos de café o tazas humeantes de banco de imágenes;
- frases con exclamaciones, superlativos o clichés ("¡el mejor café!", "aroma que enamora");
- llenar el espacio, centrar todo con cajas y sombras, o usar muchos emojis.

---

## 2. Negocio

| | |
|---|---|
| Nombre | Lattitude Coffee |
| Categoría | Cafetería de especialidad independiente (café de especialidad, matcha ceremonial, cold brew, refrescos y comida) |
| Ciudad | Mérida, Yucatán, México (Paraíso Maya, norte de Mérida) |
| Sitio | https://lattitudecoffee.mx |
| Tagline | Café para gente en movimiento. |
| Dirección | Paraíso Maya · Calle 16 A, entre 15 A y 15 B · Mérida, Yucatán |
| Coordenadas | 21°01′11.6″N / 89°34′16.2″W |
| Horario | Lunes a viernes 9:00–21:00 · Sábado 10:00–18:00 · Domingo cerrado |
| Otros datos | Solo walk-in · Efectivo y tarjeta · Sitio bilingüe (español por defecto, inglés en `/en/`) |

---

## 3. Logo

**Archivos**

| Archivo | Formato | Variante |
|---|---|---|
| https://lattitudecoffee.mx/logotipo.svg | SVG | Horizontal (logotipo) |
| https://lattitudecoffee.mx/isotipo.svg | SVG | Isotipo |
| https://lattitudecoffee.mx/favicon.svg | SVG | Isotipo |
| https://lattitudecoffee.mx/lealtad/icon-512.png | PNG | Isotipo (ícono de app) |
| https://lattitudecoffee.mx/apple-touch-icon.png | PNG | Isotipo |

**Cómo es**

- **Logotipo:** la palabra LATTITUDE en mayúsculas, en letras de palo seco muy condensadas, altas y de trazo fino (líneas delgadas y uniformes), con un pequeño símbolo de grado (°) arriba a la derecha.
- **Isotipo:** una forma orgánica negra y redondeada parecida a una "l" minúscula con la base curvada hacia la derecha (como una gota que se dobla), con un pequeño círculo de grado (°) arriba a la izquierda.
- Ambos son monocromos, relleno `#0A0A0A`.

**Uso**

- Sobre fondo blanco va en negro (`#0A0A0A`).
- Sobre negro va en blanco o hueso: en la tarjeta de lealtad, en el pase de Longitude y en el menú de navegación (que invierte el color sobre la foto).
- En el inicio el logotipo aparece enorme y centrado (60.5% del ancho de pantalla, de 403 a 922 px).
- El isotipo se usa solo en la navegación, a 34 px de alto (72 px de barra en móvil).
- Nunca se ve con color, sombra ni contorno.
- Tamaño mínimo y espacio alrededor: **inferido**; no hay manual.
- El logotipo está dibujado como imagen, no escrito con una fuente. No existe un archivo del logo en blanco (en el sitio se pinta de blanco con código).

---

## 4. Color

Modo: **claro**, con franjas oscuras.

| Nombre | HEX | Rol | Dónde aparece | Evidencia | Confianza |
|---|---|---|---|---|---|
| Blanco | `#FFFFFF` | Fondo | Fondo general; texto y botones sobre secciones oscuras | `:root --bg:#fff`; `meta theme-color #ffffff` | Observado |
| Negro | `#000000` | Texto | Titulares, texto principal, bordes de botones, relleno de botón al pasar el cursor, selección de texto | `:root --ink:#000`; `.btn border:1px solid #000`; `::selection` | Observado |
| Negro carbón | `#0A0A0A` | Secundario | Color del logo, tarjeta de lealtad, secciones oscuras, pantallas de sobres y pase de Longitude | `:root --dark:#0a0a0a`; `logotipo.svg .st0{fill:#0A0A0A}` | Observado |
| Hueso | `#F7F5F0` | Acento | Único tono cálido: avatar y sellos de la tarjeta de lealtad, texto claro sobre negro en lealtad | `.lt-card color:#f7f5f0`; `.lt-avatar background:#f7f5f0` (27 usos) | Observado |
| Gris secundario | `#525252` | Texto | Párrafos, subtítulos y etiquetas `.muted` | `:root --secondary:#525252` | Observado |
| Gris apagado | `#737373` | Texto | Texto deshabilitado o de menor jerarquía | `:root --muted:#737373` | Observado |
| Gris suave | `#F4F4F2` | Fondo | Fondo de la sección de bebidas destacadas | `:root --soft:#f4f4f2`; `.drinks` | Observado |
| Línea | `#E6E6E6` | Borde | Filetes finos que separan secciones, tarjetas y filas (en el código es negro al 10%; `#E6E6E6` es su equivalente sobre blanco) | `:root --line:rgba(0,0,0,.10)` | Observado |
| Gris sobre negro | `#9A9A9A` | Texto | Etiquetas y textos secundarios dentro de áreas negras | `.lt-muted{color:#9a9a9a}` | Observado |
| Rojo de error | `#C0392B` | Borde | Solo mensajes de error en formularios; **no es color de marca** | `.lg-err`, `.lg-form [aria-invalid=true]` | Observado |

La marca es casi monocroma: no tiene color de acento, y el único tono cálido es el hueso `#F7F5F0`. Fuera del sitio, la plataforma de lealtad Lomu tiene configurado el color `#1F44FF` (azul), que no aparece en la web.

---

## 5. Tipografía

| Uso | Familia | Pesos | Fuente | Detalles |
|---|---|---|---|---|
| Títulos (display) | **Inter** | 700 | [Google Fonts](https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap) | Caja normal · tracking muy cerrado (-0.055em a -0.07em) · interlineado .78 a .95 |
| Textos (body) | **Inter** | 400, 500, 600 | [Google Fonts](https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap) | Interlineado 1.5 · tracking -0.02em a -0.025em en párrafos grandes |
| Detalles (accent) | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | 400–700 | Fuente monoespaciada del sistema (no se descarga; se ve distinta en cada dispositivo) | Etiquetas, botones, pills, coordenadas y datos en MAYÚSCULAS con tracking amplio (.08em a .12em), casi siempre a 10–12 px |

**Escala**

| Nivel | Valor |
|---|---|
| H1 | Inter 700, `clamp(52px, 9vw, 140px)`, interlineado .88, tracking -0.06em (portadas de Nosotros, Menú, Comunidades) |
| H2 | Inter 700, `clamp(56px, 8vw, 124px)`, interlineado .91, tracking -0.065em. Subtítulo de sección: `clamp(38px, 5vw, 76px)`, tracking -0.055em |
| Body | Inter 400, 16 px base. Párrafos destacados: `clamp(18px, 1.8vw, 24px)`, interlineado 1.5, color `#525252` |
| Small | Monoespaciada, 11 px, MAYÚSCULAS, tracking .11em, interlineado 1.35 (clase `.meta`) |

---

## 6. Formas y componentes

**Redondeo**

- Botones: 0 px (esquinas rectas).
- Pills y etiquetas: 999 px.
- Fotos de tarjeta: 4 px.
- Fotos destacadas: esquinas asimétricas `4px 100px 4px 42px`.
- Ventanas y paneles: 18–24 px.
- Tarjeta de lealtad: 4.4% de su ancho (unos 22–28 px).

**Botones**

- Contorno, no relleno: borde de 1 px negro, fondo transparente, esquinas rectas.
- Texto en MAYÚSCULAS de 12 px con tracking .08em, padding 14×16 px, mínimo 190 px de ancho.
- Texto a la izquierda y flecha a la derecha.
- Al pasar el cursor se rellena de negro con texto blanco y sube 2 px.
- Sobre fondo oscuro: igual, pero en blanco.
- Las pills son monoespaciadas de 10 px, con borde y redondeo completo.

---

## 7. Fotografía

**Mejores fotos del sitio**

- https://lattitudecoffee.mx/images/mesa-trabajo-lattitude-cafe-especialidad.webp
- https://lattitudecoffee.mx/images/espresso-lattitude-cafe-especialidad.webp
- https://lattitudecoffee.mx/images/matcha-vasos-lattitude.webp
- https://lattitudecoffee.mx/images/amigas-lattitude-cafe-especialidad.webp
- https://lattitudecoffee.mx/images/dirty-horchata.webp
- https://lattitudecoffee.mx/images/vanilla-coldbrew-latte.webp
- https://lattitudecoffee.mx/images/flat-white.webp
- https://lattitudecoffee.mx/images/mango-lychee-refresher.webp
- https://lattitudecoffee.mx/images/barista-lattitude-cafe-especialidad.webp

**Estilo (inferido de las fotos revisadas)**

- Luz natural suave y contraste medio.
- Temperatura neutra a cálida: cremas, madera, corcho, verde olivo de la pared.
- Encuadres cerrados de producto y manos en acción (escribir, servir, sostener la bebida).
- Mesas negras brillantes como fondo.
- Objetos de marca visibles: sticker en la laptop, playera, vasos con logo.
- La gente aparece natural y sonriendo, sin pose de estudio, a veces sin mostrar la cara.

**Tratamiento (observado)**

- Color natural, sin filtros, sin blanco y negro y sin duotono.
- El sitio pone sobre las fotos una etiqueta monoespaciada (p. ej. "MESA / ÚTIL") y una regla de marcas finas en la parte inferior.
- Las fotos destacadas llevan esquinas asimétricas.

---

## 8. Elementos gráficos (motivos)

- **Coordenadas y grados:** "21°01′11.6″N / 89°34′16.2″W", el símbolo ° del logo, "POSICIÓN ACTUAL / MÉRIDA".
- **Etiquetas monoespaciadas en MAYÚSCULAS con barra:** "GENTE / EN MOVIMIENTO", "ESTADO / ABIERTO", "DIRECCIÓN / ADELANTE", "HECHO CON / INTENCIÓN".
- **Mira (crosshair):** círculo con cruz de líneas finas; también es el sello de la tarjeta de lealtad.
- **Estrella o asterisco** de líneas finas para marcar bebidas firma.
- **Regla:** fila de marcas verticales delgadas (una marca larga cada 4) como separador o barra.
- **Micrográficos tipo instrumento:** ojo, globo terráqueo, flechas, perfil de cabeza, códigos de serie ("43R-004585", "E 0005 20") y el texto tachado "SPACE BEYOND MINIMAL" (`public/micrographic-050.svg` y 18 símbolos en `public/micrographic-symbols/`).
- **Pills** de borde fino con redondeo completo.
- **Filetes de 1 px** arriba de cada bloque en lugar de cajas.
- **Taza de café en línea fina** (último sello de la tarjeta).
- **Frase-sello:** "NADA POR ACCIDENTE".

---

## 9. Composición

Editorial y con mucho aire:

- Márgenes laterales de 22 a 72 px y secciones con 100–210 px de espacio vertical.
- Titulares enormes y apretados contra párrafos grises cortos.
- Portadas centradas (logotipo gigante, "Cada café cuenta.") mezcladas con rejillas asimétricas de dos columnas (foto grande a un lado, texto al otro).
- Fotos grandes, a menudo a todo el ancho de la columna.
- Alterna franjas blancas, gris suave (`#F4F4F2`) y negras.
- Separa con filetes finos, no con cajas ni sombras.
- El cursor del sitio es un círculo que invierte colores.

---

## 10. Voz

**Tono:** directa · sobria · segura sin presumir · con intención · ligeramente irónica.

**Persona:** tú (tuteo). La marca habla como "nosotros" en temas de oficio ("Nos importa la calidad…", "Colaboramos con comunidades…").

**Emoji:** pocos. Ninguno en las páginas; solo ☕ en el texto para compartir en Instagram ("Mi avatar de @lattitudecoffee ☕ …") y ✈️ en el mensaje de pedido de Longitude.

**Sí hace**

- Frases cortas, a veces fragmentos sin verbo ("Calma en vaso.", "Sin más explicación.").
- Ritmo de tres: "Ácido, fresco y diferente.", "Suave, redondo y con poca acidez."
- Explica el porqué práctico de las cosas (mesa cómoda, contactos, buen internet).
- Usa el vocabulario de coordenadas y movimiento: posición, dirección, ruta, coordenadas.
- Niega lo típico con "sin": "sin tanto show", "sin prisa", "sin venta forzada".
- Es honesta y concreta con datos (precios, horarios, "solo walk-in").
- Remates secos con humor discreto ("Sin café, y sin tener que justificarlo.").

**Nunca hace**

- Superlativos y exageraciones ("el mejor café de Mérida", "¡increíble!").
- Signos de exclamación y lenguaje de vendedor ("¡No te lo pierdas!", "¡Aprovecha!").
- Clichés de cafetería romántica ("aroma que abraza", "momento mágico").
- Muchos emojis o hashtags en el cuerpo del texto.
- Hablar de usted o en tono corporativo.
- Frases de campaña vacías (la propia marca dice "Eso no es una frase de campaña.").

**Llamados a la acción (tal como aparecen)**

Cómo llegar · Ver bebidas · Ver menú completo · Obtener mi tarjeta · Armar mi pedido · Visitar Lattitude Coffee · Ver lo que más se pide · Calificar en Google · Compartir mi avatar · Volver a Lattitude Coffee

**Frases textuales de la página**

> Café para gente en movimiento.

> Buen café sin tanto show.

> Nada aquí está por accidente.

> Ven con una laptop, una conversación o una idea a medias. Ponte cómodo. Sigue en movimiento.

> Un shot, sin distracciones. El punto de partida de todo lo demás.

> Chocolate con leche. Sin café, y sin tener que justificarlo.

> Eso no es una frase de campaña. Es el filtro detrás de cada decisión — para que el tiempo que pasas aquí funcione un poco mejor que el de antes.

> Esto no se trata de dónde hemos estado. Se trata de hacia dónde vas tú ahora.

> Esta página se movió, o nunca existió. De cualquier forma, no estás perdido — solo fuera de ruta.

> Cada café cuenta.

**Puntos fuertes reales**

- Jarabes hechos en casa con ingredientes naturales: horchata, chai y caramelo ("preparados aquí, no servidos de una botella").
- Bebidas firma: Dirty horchata, Orange tonic y Matcha horchata.
- Matcha ceremonial y línea de tonics (espresso sobre agua tónica).
- Proteína natural sin sabor que se agrega a cualquier bebida, "sin venta forzada".
- Espacio pensado para trabajar: mesas cómodas, contactos y buen internet.
- Origen del nombre: un juego de palabras con latte que se volvió latitud, coordenadas y movimiento.
- Dos fundadores que aprendieron con un amigo barista, "una pregunta a la vez".
- Colaboraciones con comunidades: LET'S RIDE (ciclismo indoor) y Vatten Terapia Física.
- Tarjeta de lealtad con avatar y bebida de cortesía a los 6 sellos.
- Premios y reseñas: no aparecen en el sitio.

---

## 11. Productos destacados

| Producto | Descripción (textual) | Precio |
|---|---|---|
| Dirty horchata ★ | Horchata de la casa con un shot de espresso. La de siempre, en otras coordenadas. | $75 MXN |
| Orange tonic ★ | Espresso, naranja y agua tónica. Cítrico, amargo y brillante. | $80 MXN |
| Matcha horchata ★ | Matcha sobre horchata de la casa. Nuestra firma sin café. | $80 MXN |
| Cold brew | Café extraído en frío, sin prisa. Suave, redondo y con poca acidez. | $70 MXN |
| Flat white | Menos espuma, más café. Textura sedosa con el espresso al frente. | $65 MXN |
| Dirty chai latte | Chai de la casa, especiado y cálido, con un shot de espresso encima. | $85 MXN |
| Mango lychee refresher | Té de mango y lychee con agua tónica. Frutal y brillante. | $75 MXN |
| London fog | Earl grey con vainilla sin azúcar y leche vaporizada. Calma en vaso. | $70 MXN |
| Grilled cheese sandwich | Mezcla de tres quesos, dorado en plancha. Incluye papas. | $110 MXN |

★ = bebida firma en el menú. Menú completo: https://lattitudecoffee.mx/menu/

---

## 12. Canales

| Canal | Enlace |
|---|---|
| Instagram | https://www.instagram.com/lattitudecoffee |
| WhatsApp | — (pendiente: el +52 999 955 6212 que aparece en la página es personal) |
| Google Maps | https://maps.app.goo.gl/Z8L3mJFAC32dR3XL7 |
| Pedidos | https://lattitudecoffee.mx/longitude/ (aún sin pedidos: el botón dice "Próximamente") |
| Menú | https://lattitudecoffee.mx/menu/ |
| Tarjeta de lealtad | https://lattitudecoffee.mx/lealtad/ |
| Reseñas en Google | https://g.page/r/CXMPF8yzmwHbEBM/review |
| LET'S RIDE | https://lattitudecoffee.mx/letsride |
| Vatten | https://lattitudecoffee.mx/vatten |

---

## 13. Lo que falta

- **Manual de marca o archivos originales del logo**, si existen. Falta el nombre de la letra del logotipo, una versión en blanco y las reglas de espacio y tamaño mínimo.
- **Número oficial de WhatsApp o teléfono del negocio.**
- **Reseñas, premios o menciones de prensa** que quieras destacar; en el sitio no hay ninguno.
- **Fotos originales en alta resolución** de las bebidas destacadas (`dirty-horchata`, `flat-white`, etc.) para impresión; en el sitio están optimizadas para web.

---

## Anexo: JSON

```json
{
  "business": {
    "name": "Lattitude Coffee",
    "category": "Cafetería de especialidad independiente (café de especialidad, matcha ceremonial, cold brew, refrescos y comida)",
    "city": "Mérida, Yucatán, México (Paraíso Maya, norte de Mérida)",
    "siteUrl": "https://lattitudecoffee.mx",
    "tagline": "Café para gente en movimiento."
  },
  "logo": {
    "files": [
      { "url": "https://lattitudecoffee.mx/logotipo.svg", "format": "svg", "variant": "horizontal" },
      { "url": "https://lattitudecoffee.mx/isotipo.svg", "format": "svg", "variant": "isotipo" },
      { "url": "https://lattitudecoffee.mx/favicon.svg", "format": "svg", "variant": "isotipo" },
      { "url": "https://lattitudecoffee.mx/lealtad/icon-512.png", "format": "png", "variant": "isotipo" },
      { "url": "https://lattitudecoffee.mx/apple-touch-icon.png", "format": "png", "variant": "isotipo" }
    ],
    "description": "Logotipo: la palabra LATTITUDE en mayúsculas, en letras de palo seco muy condensadas, altas y de trazo fino (líneas delgadas y uniformes), con un pequeño símbolo de grado (°) arriba a la derecha. Isotipo: una forma orgánica negra y redondeada parecida a una 'l' minúscula con la base curvada hacia la derecha (como una gota que se dobla), con un pequeño círculo de grado (°) arriba a la izquierda. Ambos son monocromos, relleno #0A0A0A.",
    "usage": "Sobre fondo blanco va en negro (#0A0A0A). Sobre negro va en blanco o hueso: en la tarjeta de lealtad, en el pase de Longitude y en el menú de navegación (que invierte el color sobre la foto). En el inicio el logotipo aparece enorme y centrado (60.5% del ancho de pantalla, de 403 a 922 px). El isotipo se usa solo en la navegación a 34 px de alto (72 px de barra en móvil). Tamaño mínimo y espacio alrededor: inferido; no hay manual. Nunca se ve con color, sombra ni contorno."
  },
  "colors": [
    { "name": "Blanco", "hex": "#FFFFFF", "role": "fondo", "usage": "Fondo general de todas las páginas; texto y botones sobre secciones oscuras", "evidence": ":root --bg:#fff; meta theme-color #ffffff", "confidence": "observado" },
    { "name": "Negro", "hex": "#000000", "role": "texto", "usage": "Titulares, texto principal, bordes de botones, relleno de botón al pasar el cursor, selección de texto", "evidence": ":root --ink:#000; .btn border:1px solid #000; ::selection", "confidence": "observado" },
    { "name": "Negro carbón", "hex": "#0A0A0A", "role": "secundario", "usage": "Color del logo, tarjeta de lealtad, secciones oscuras, fondo de las pantallas de sobres y pase de Longitude", "evidence": ":root --dark:#0a0a0a; logotipo.svg .st0{fill:#0A0A0A}; .lt-card background", "confidence": "observado" },
    { "name": "Hueso", "hex": "#F7F5F0", "role": "acento", "usage": "Único tono cálido: fondo del avatar y sellos de la tarjeta de lealtad, texto claro sobre negro en lealtad", "evidence": ".lt-card color:#f7f5f0; .lt-avatar background:#f7f5f0 (27 usos en global.css)", "confidence": "observado" },
    { "name": "Gris secundario", "hex": "#525252", "role": "texto", "usage": "Párrafos, subtítulos y etiquetas .muted", "evidence": ":root --secondary:#525252", "confidence": "observado" },
    { "name": "Gris apagado", "hex": "#737373", "role": "texto", "usage": "Texto deshabilitado o de menor jerarquía", "evidence": ":root --muted:#737373", "confidence": "observado" },
    { "name": "Gris suave", "hex": "#F4F4F2", "role": "fondo", "usage": "Fondo de la sección de bebidas destacadas", "evidence": ":root --soft:#f4f4f2; .drinks background", "confidence": "observado" },
    { "name": "Línea", "hex": "#E6E6E6", "role": "borde", "usage": "Filetes finos que separan secciones, tarjetas y filas (en el código es negro al 10% de opacidad; #E6E6E6 es su equivalente sobre blanco)", "evidence": ":root --line:rgba(0,0,0,.10)", "confidence": "observado" },
    { "name": "Gris sobre negro", "hex": "#9A9A9A", "role": "texto", "usage": "Etiquetas y textos secundarios dentro de áreas negras (tarjeta de lealtad, sobres)", "evidence": ".lt-muted{color:#9a9a9a}", "confidence": "observado" },
    { "name": "Rojo de error", "hex": "#C0392B", "role": "borde", "usage": "Solo mensajes de error en formularios; no es color de marca", "evidence": ".lg-err, .lg-form [aria-invalid=true]", "confidence": "observado" }
  ],
  "mode": "light",
  "fonts": {
    "display": { "family": "Inter", "weights": [700], "source": "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap", "case": "normal", "letterSpacing": "muy cerrado: -0.055em a -0.07em; interlineado .78 a .95", "usage": "títulos" },
    "body": { "family": "Inter", "weights": [400, 500, 600], "source": "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap", "usage": "textos (interlineado 1.5, tracking -0.02em a -0.025em en párrafos grandes)" },
    "accent": { "family": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", "weights": [400, 500, 600, 700], "source": "fuente monoespaciada del sistema (no se descarga; se ve distinta en cada dispositivo)", "usage": "etiquetas, botones, pills, coordenadas y datos en MAYÚSCULAS con tracking amplio (.08em a .12em), casi siempre a 10–12 px" }
  },
  "typeScale": {
    "h1": "Inter 700, clamp(52px, 9vw, 140px), interlineado .88, tracking -0.06em (portadas de Nosotros, Menú, Comunidades)",
    "h2": "Inter 700, clamp(56px, 8vw, 124px), interlineado .91, tracking -0.065em; subtítulo de sección: clamp(38px, 5vw, 76px), tracking -0.055em",
    "body": "Inter 400, 16px base; párrafos destacados clamp(18px, 1.8vw, 24px), interlineado 1.5, color #525252",
    "small": "Monoespaciada, 11px, MAYÚSCULAS, tracking .11em, interlineado 1.35 (clase .meta)"
  },
  "radius": "Botones: 0 px (esquinas rectas). Pills y etiquetas: 999 px. Fotos de tarjeta: 4 px. Fotos destacadas: esquinas asimétricas 4px 100px 4px 42px. Ventanas y paneles: 18–24 px. Tarjeta de lealtad: 4.4% de su ancho (unos 22–28 px).",
  "buttons": "Contorno, no relleno: borde de 1 px negro, fondo transparente, esquinas rectas, texto en MAYÚSCULAS de 12 px con tracking .08em, padding 14×16 px, mínimo 190 px de ancho, texto a la izquierda y flecha a la derecha. Al pasar el cursor se rellena de negro con texto blanco y sube 2 px. Sobre fondo oscuro es igual pero en blanco. Las pills son monoespaciadas de 10 px con borde y redondeo completo.",
  "photos": {
    "urls": [
      "https://lattitudecoffee.mx/images/mesa-trabajo-lattitude-cafe-especialidad.webp",
      "https://lattitudecoffee.mx/images/espresso-lattitude-cafe-especialidad.webp",
      "https://lattitudecoffee.mx/images/matcha-vasos-lattitude.webp",
      "https://lattitudecoffee.mx/images/amigas-lattitude-cafe-especialidad.webp",
      "https://lattitudecoffee.mx/images/dirty-horchata.webp",
      "https://lattitudecoffee.mx/images/vanilla-coldbrew-latte.webp",
      "https://lattitudecoffee.mx/images/flat-white.webp",
      "https://lattitudecoffee.mx/images/mango-lychee-refresher.webp",
      "https://lattitudecoffee.mx/images/barista-lattitude-cafe-especialidad.webp"
    ],
    "style": "Inferido de las fotos revisadas. Luz natural suave y contraste medio. Temperatura neutra a cálida: cremas, madera, corcho, verde olivo de la pared. Encuadres cerrados de producto y manos en acción (escribir, servir, sostener la bebida), mesas negras brillantes como fondo, y objetos de marca visibles: sticker en la laptop, playera, vasos con logo. La gente aparece natural y sonriendo, sin pose de estudio, a veces sin mostrar la cara.",
    "treatment": "Color natural, sin filtros, sin blanco y negro y sin duotono (observado). El sitio pone sobre las fotos una etiqueta monoespaciada (p. ej. 'MESA / ÚTIL') y una regla de marcas finas en la parte inferior; las fotos destacadas llevan esquinas asimétricas."
  },
  "motifs": [
    "Coordenadas y grados: '21°01′11.6″N / 89°34′16.2″W', el símbolo ° del logo, 'POSICIÓN ACTUAL / MÉRIDA'",
    "Etiquetas monoespaciadas en MAYÚSCULAS con barra: 'GENTE / EN MOVIMIENTO', 'ESTADO / ABIERTO', 'DIRECCIÓN / ADELANTE', 'HECHO CON / INTENCIÓN'",
    "Mira (crosshair): círculo con cruz de líneas finas; también se usa como sello en la tarjeta de lealtad",
    "Estrella o asterisco de líneas finas para marcar bebidas firma",
    "Regla: fila de marcas verticales delgadas (con una marca larga cada 4) como separador o barra",
    "Micrográficos tipo instrumento: ojo, globo terráqueo, flechas, perfil de cabeza, códigos de serie ('43R-004585', 'E 0005 20') y el texto tachado 'SPACE BEYOND MINIMAL' (public/micrographic-050.svg y 18 símbolos en /micrographic-symbols/)",
    "Pills de borde fino con redondeo completo",
    "Filetes de 1 px arriba de cada bloque (border-top) en lugar de cajas",
    "Ícono de taza de café en línea fina (último sello de la tarjeta)",
    "Frase-sello 'NADA POR ACCIDENTE'"
  ],
  "layout": "Editorial y con mucho aire: márgenes laterales de 22 a 72 px y secciones con 100–210 px de espacio vertical. Titulares enormes y apretados contra párrafos grises cortos. Mezcla portadas centradas (logotipo gigante, 'Cada café cuenta.') con rejillas asimétricas de dos columnas (foto grande a un lado y texto al otro). Fotos grandes, a menudo a todo el ancho de la columna. Alterna franjas blancas, gris suave (#F4F4F2) y negras. Separa con filetes finos, no con cajas ni sombras. El cursor del sitio es un círculo que invierte colores.",
  "voice": {
    "tone": ["directa", "sobria", "segura sin presumir", "con intención", "ligeramente irónica"],
    "person": "tú (tuteo); la marca habla como 'nosotros' en temas de oficio ('Nos importa la calidad…', 'Colaboramos con comunidades…')",
    "emoji": "pocos: ninguno en las páginas; solo ☕ en el texto para compartir en Instagram ('Mi avatar de @lattitudecoffee ☕ …') y ✈️ en el mensaje de pedido de Longitude",
    "do": [
      "Frases cortas, a veces fragmentos sin verbo ('Calma en vaso.', 'Sin más explicación.')",
      "Ritmo de tres: 'Ácido, fresco y diferente.', 'Suave, redondo y con poca acidez.'",
      "Explicar el porqué práctico de las cosas (mesa cómoda, contactos, buen internet)",
      "Usar el vocabulario de coordenadas y movimiento: posición, dirección, ruta, coordenadas",
      "Negar lo típico con 'sin': 'sin tanto show', 'sin prisa', 'sin venta forzada'",
      "Ser honesta y concreta con datos (precios, horarios, 'solo walk-in')",
      "Remates secos con humor discreto ('Sin café, y sin tener que justificarlo.')"
    ],
    "dont": [
      "Superlativos y exageraciones ('el mejor café de Mérida', '¡increíble!')",
      "Signos de exclamación y lenguaje de vendedor ('¡No te lo pierdas!', '¡Aprovecha!')",
      "Clichés de cafetería romántica ('aroma que abraza', 'momento mágico')",
      "Muchos emojis o hashtags en el cuerpo del texto",
      "Hablar de usted o en tono corporativo",
      "Frases de campaña vacías: la propia marca dice 'Eso no es una frase de campaña.'"
    ],
    "ctas": ["Cómo llegar", "Ver bebidas", "Ver menú completo", "Obtener mi tarjeta", "Armar mi pedido", "Visitar Lattitude Coffee", "Ver lo que más se pide", "Calificar en Google", "Compartir mi avatar", "Volver a Lattitude Coffee"],
    "samples": [
      "Café para gente en movimiento.",
      "Buen café sin tanto show.",
      "Nada aquí está por accidente.",
      "Ven con una laptop, una conversación o una idea a medias. Ponte cómodo. Sigue en movimiento.",
      "Un shot, sin distracciones. El punto de partida de todo lo demás.",
      "Chocolate con leche. Sin café, y sin tener que justificarlo.",
      "Eso no es una frase de campaña. Es el filtro detrás de cada decisión — para que el tiempo que pasas aquí funcione un poco mejor que el de antes.",
      "Esto no se trata de dónde hemos estado. Se trata de hacia dónde vas tú ahora.",
      "Esta página se movió, o nunca existió. De cualquier forma, no estás perdido — solo fuera de ruta.",
      "Cada café cuenta."
    ],
    "highlights": [
      "Jarabes hechos en casa con ingredientes naturales: horchata, chai y caramelo ('preparados aquí, no servidos de una botella')",
      "Bebidas firma: Dirty horchata, Orange tonic y Matcha horchata",
      "Matcha ceremonial y línea de tonics (espresso sobre agua tónica)",
      "Proteína natural sin sabor que se agrega a cualquier bebida, 'sin venta forzada'",
      "Espacio pensado para trabajar: mesas cómodas, contactos y buen internet",
      "Origen del nombre: un juego de palabras con latte que se volvió latitud, coordenadas y movimiento",
      "Dos fundadores que aprendieron con un amigo barista, 'una pregunta a la vez'",
      "Colaboraciones con comunidades: LET'S RIDE (ciclismo indoor) y Vatten Terapia Física",
      "Tarjeta de lealtad con avatar y bebida de cortesía a los 6 sellos",
      "Premios y reseñas: no aparecen en el sitio"
    ]
  },
  "products": [
    { "name": "Dirty horchata", "description": "Horchata de la casa con un shot de espresso. La de siempre, en otras coordenadas.", "price": "$75 MXN · firma" },
    { "name": "Orange tonic", "description": "Espresso, naranja y agua tónica. Cítrico, amargo y brillante.", "price": "$80 MXN · firma" },
    { "name": "Matcha horchata", "description": "Matcha sobre horchata de la casa. Nuestra firma sin café.", "price": "$80 MXN · firma" },
    { "name": "Cold brew", "description": "Café extraído en frío, sin prisa. Suave, redondo y con poca acidez.", "price": "$70 MXN" },
    { "name": "Flat white", "description": "Menos espuma, más café. Textura sedosa con el espresso al frente.", "price": "$65 MXN" },
    { "name": "Dirty chai latte", "description": "Chai de la casa, especiado y cálido, con un shot de espresso encima.", "price": "$85 MXN" },
    { "name": "Mango lychee refresher", "description": "Té de mango y lychee con agua tónica. Frutal y brillante.", "price": "$75 MXN" },
    { "name": "London fog", "description": "Earl grey con vainilla sin azúcar y leche vaporizada. Calma en vaso.", "price": "$70 MXN" },
    { "name": "Grilled cheese sandwich", "description": "Mezcla de tres quesos, dorado en plancha. Incluye papas.", "price": "$110 MXN" }
  ],
  "channels": {
    "instagram": "https://www.instagram.com/lattitudecoffee",
    "whatsapp": "",
    "maps": "https://maps.app.goo.gl/Z8L3mJFAC32dR3XL7",
    "orders": "https://lattitudecoffee.mx/longitude/ (aún sin pedidos: el botón dice 'Próximamente')",
    "other": [
      "Menú: https://lattitudecoffee.mx/menu/",
      "Tarjeta de lealtad: https://lattitudecoffee.mx/lealtad/",
      "Reseñas en Google: https://g.page/r/CXMPF8yzmwHbEBM/review",
      "LET'S RIDE: https://lattitudecoffee.mx/letsride",
      "Vatten: https://lattitudecoffee.mx/vatten"
    ]
  },
  "notes": "Horario: lunes a viernes 9:00–21:00, sábado 10:00–18:00, domingo cerrado; solo walk-in; efectivo y tarjeta. Dirección: Paraíso Maya · Calle 16 A, entre 15 A y 15 B · Mérida, Yucatán. El sitio es bilingüe (español por defecto, inglés en /en/). La marca es casi monocroma: no tiene color de acento, y el único tono cálido es el hueso #F7F5F0. Fuera del sitio, la plataforma de lealtad Lomu tiene configurado el color #1F44FF (azul), que no aparece en la web. WhatsApp va vacío: el teléfono +52 999 955 6212 sigue en la página como 'Teléfono', pero dijiste que es personal. El logotipo está dibujado como imagen, no escrito con una fuente; no hay un archivo del logo en blanco (en el sitio se pinta de blanco con código)."
}
```
