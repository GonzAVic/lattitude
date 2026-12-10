export type Locale = "en" | "es";
export const locales: Locale[] = ["en", "es"];
export const defaultLocale: Locale = "es";

export function otherLocale(lang: Locale): Locale {
  return lang === "en" ? "es" : "en";
}

/** Prefix for locale-aware absolute paths. Spanish lives at "/", English at "/en/". */
export function localePath(lang: Locale, path: string = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return lang === "es" ? clean : `/en${clean}`;
}

export const site = {
  en: {
    title: "Lattitude Coffee — Specialty coffee shop in Mérida, Yucatán",
    description:
      "Specialty coffee shop in Paraíso Maya, Mérida. Coffee, ceremonial matcha, cold brew and food made with natural ingredients — and a good space to work. Open Mon–Sat.",
    ogAlt: "Lattitude Coffee — Specialty coffee shop in Mérida, Yucatán",
  },
  es: {
    title: "Lattitude Coffee | Cafetería de especialidad en Mérida, Yucatán",
    description:
      "Cafetería de especialidad en Paraíso Maya, Mérida. Café, matcha ceremonial, cold brew y comida con ingredientes naturales — y un buen espacio para trabajar. Abierto Lun–Sáb.",
    ogAlt: "Lattitude Coffee — Cafetería de especialidad en Mérida, Yucatán",
  },
} as const;

export const nav = {
  en: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    drinks: "Drinks",
    menu: "Menu",
    loyalty: "Loyalty",
    communities: "Communities",
    events: "Events",
    visit: "Visit",
    about: "About",
    longitude: "Longitude",
    currentPosition: "Current position",
    hours: "Mon–Fri / 09:00–21:00 · Sat / 10:00–18:00",
    instagram: "@lattitudecoffee",
    switchTo: "ES",
    switchAria: "Switch to Spanish",
  },
  es: {
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    drinks: "Bebidas",
    menu: "Menú",
    loyalty: "Lealtad",
    communities: "Comunidades",
    events: "Eventos",
    visit: "Visítanos",
    about: "Nosotros",
    longitude: "Longitude",
    currentPosition: "Posición actual",
    hours: "Lun–Vie / 09:00–21:00 · Sáb / 10:00–18:00",
    instagram: "@lattitudecoffee",
    switchTo: "EN",
    switchAria: "Switch to English",
  },
} as const;

export const hero = {
  en: {
    hours: "Mon–Fri / 09:00–21:00 · Sat / 10:00–18:00",
    subhead: "Coffee for people in motion.",
    directions: "Get directions",
    explore: "Explore drinks",
  },
  es: {
    hours: "Lun–Vie / 09:00–21:00 · Sáb / 10:00–18:00",
    subhead: "Café para gente en movimiento.",
    directions: "Cómo llegar",
    explore: "Ver bebidas",
  },
} as const;

export const marqueeCards = {
  en: [
    { variant: "a", img: "/images/marquee-overhead-duo.webp", alt: "Overhead shot of a latte with leaf art and an iced coffee to go, a hand's shadow crossing the pavement", label: "Coffee / Craft" },
    { variant: "b", img: "/images/marquee-plant-cup.webp", alt: "Lattitude Coffee to-go cup tucked into green plant leaves", label: "Natural / Ingredients" },
    { variant: "c", img: "/images/marquee-two-cups.webp", alt: "Two Lattitude Coffee cups on a table, a latte with heart art next to a to-go cup", label: "Movement / To go" },
    { variant: "d", img: "/images/marquee-cookie-hand.webp", alt: "Hand holding a chocolate chip cookie against a green ribbed wall", label: "Food / Sweet" },
  ],
  es: [
    { variant: "a", img: "/images/marquee-overhead-duo.webp", alt: "Toma cenital de un latte con arte y un café helado para llevar, con la sombra de una mano sobre el pavimento", label: "Café / Oficio" },
    { variant: "b", img: "/images/marquee-plant-cup.webp", alt: "Vaso de Lattitude Coffee para llevar entre hojas de una planta verde", label: "Natural / Ingredientes" },
    { variant: "c", img: "/images/marquee-two-cups.webp", alt: "Dos vasos de Lattitude Coffee sobre una mesa, un latte con arte de corazón junto a un vaso para llevar", label: "Movimiento / Para llevar" },
    { variant: "d", img: "/images/marquee-cookie-hand.webp", alt: "Mano sosteniendo una galleta con chispas de chocolate contra una pared verde acanalada", label: "Comida / Dulce" },
  ],
} as const;

export const marquee = {
  en: { eyebrow: "Coffee · Ceremonial matcha · Refreshers · Food", hint: "Drag to explore" },
  es: { eyebrow: "Café · Matcha ceremonial · Refrescos · Comida", hint: "Arrastra para explorar" },
} as const;

export const intent = {
  en: { heading: "Made for real life." },
  es: { heading: "Hecho para la vida real." },
} as const;

export const intentStories = {
  en: [
    { img: "/images/mesa-trabajo-lattitude-cafe-especialidad.webp", alt: "Person in a Lattitude T-shirt typing on a laptop with a Lattitude sticker, next to an iced latte on a cork coaster", label: "Table / Useful", title: "A place to get something done.", body: "Come with a laptop, a conversation or a half-finished idea. Stay comfortable. Keep moving." },
    { img: "/images/espresso-lattitude-cafe-especialidad.webp", alt: "Espresso pouring from the machine into a glass measuring pitcher at Lattitude Coffee", label: "Detail / Matters", title: "Good coffee without the theater.", body: "We care about quality, balance and the details that make a drink worth coming back for." },
    { img: "/images/matcha-vasos-lattitude.webp", alt: "Iced matcha seen from above, surrounded by clear Lattitude cups on a black table", label: "Simple / Useful", title: "Ingredients with a reason.", body: "Natural ingredients first. Sugar-free options where they make sense—not just because a trend told us to." },
    { img: "/images/amigas-lattitude-cafe-especialidad.webp", alt: "Two friends laughing on the bench at Lattitude Coffee, each holding an iced drink, in front of a green wall", label: "Meet / Share", title: "More than a table and a cup.", body: "Workdays, meetups, workshops and moments that put the right people in the same room." },
  ],
  es: [
    { img: "/images/mesa-trabajo-lattitude-cafe-especialidad.webp", alt: "Persona con playera de Lattitude escribiendo en una laptop con sticker de Lattitude, junto a un latte frío sobre un posavasos de corcho", label: "Mesa / Útil", title: "Un lugar para sacar las cosas adelante.", body: "Ven con una laptop, una conversación o una idea a medias. Ponte cómodo. Sigue en movimiento." },
    { img: "/images/espresso-lattitude-cafe-especialidad.webp", alt: "Espresso cayendo de la máquina a una jarra medidora de vidrio en Lattitude Coffee", label: "Detalle / Importa", title: "Buen café sin tanto show.", body: "Nos importa la calidad, el balance y los detalles que hacen que una bebida valga la pena repetir." },
    { img: "/images/matcha-vasos-lattitude.webp", alt: "Matcha frío visto desde arriba, rodeado de vasos transparentes de Lattitude sobre una mesa negra", label: "Simple / Útil", title: "Ingredientes con una razón.", body: "Ingredientes naturales primero. Opciones sin azúcar donde tienen sentido — no solo porque una tendencia lo diga." },
    { img: "/images/amigas-lattitude-cafe-especialidad.webp", alt: "Dos amigas riendo en la banca de Lattitude Coffee, cada una con una bebida fría, frente a una pared verde", label: "Reunirse / Compartir", title: "Más que una mesa y una taza.", body: "Días de trabajo, meetups, talleres y momentos que reúnen a las personas correctas en el mismo lugar." },
  ],
} as const;

export const drinksSection = {
  en: { eyebrow: "Featured at Lattitude Coffee", heading: "What people order the most.", body: "Coffee leads the menu. Matcha brings a different rhythm. Food keeps the day moving.", menuCta: "See the full menu" },
  es: { eyebrow: "Destacado en Lattitude Coffee", heading: "Lo que la gente más pide.", body: "El café lidera el menú. El matcha trae otro ritmo. La comida mantiene el día en movimiento.", menuCta: "Ver menú completo" },
} as const;

export const drinksList = {
  en: [
    { img: "/images/dirty-horchata.webp", alt: "Dirty Horchata drink", name: "Dirty Horchata", coord: "ESPRESSO / MATCHA / HORCHATA", tag: "Signature / Movement", icon: "crosshair" },
    { img: "/images/vanilla-coldbrew-latte.webp", alt: "Vanilla Cold Brew Latte drink", name: "Vanilla Cold Brew Latte", coord: "COLD BREW / VANILLA / MILK", tag: "Coffee / Cold", icon: "star" },
    { img: "/images/flat-white.webp", alt: "Flat White drink", name: "Flat White", coord: "ESPRESSO / STEAMED MILK", tag: "Coffee / Classic", icon: "crosshair" },
    { img: "/images/mango-lychee-refresher.webp", alt: "Mango Lychee Refresher drink", name: "Mango Lychee Refresher", coord: "MANGO / LYCHEE / SODA", tag: "No coffee / Bright", icon: "star" },
    { img: "/images/personas-brindando-cafe-lattitude.webp", alt: "Coffees being shared over a table at Lattitude Coffee", name: "Grilled Cheese", coord: "BREAD / CHEESE / BUTTER", tag: "Food / Comfort", icon: "crosshair" },
  ],
  es: [
    { img: "/images/dirty-horchata.webp", alt: "Bebida Dirty Horchata", name: "Dirty Horchata", coord: "ESPRESSO / MATCHA / HORCHATA", tag: "Firma / Movimiento", icon: "crosshair" },
    { img: "/images/vanilla-coldbrew-latte.webp", alt: "Bebida Vanilla Cold Brew Latte", name: "Vanilla Cold Brew Latte", coord: "COLD BREW / VAINILLA / LECHE", tag: "Café / Frío", icon: "star" },
    { img: "/images/flat-white.webp", alt: "Bebida Flat White", name: "Flat White", coord: "ESPRESSO / LECHE VAPORIZADA", tag: "Café / Clásico", icon: "crosshair" },
    { img: "/images/mango-lychee-refresher.webp", alt: "Bebida Mango Lychee Refresher", name: "Mango Lychee Refresher", coord: "MANGO / LYCHEE / SODA", tag: "Sin café / Fresco", icon: "star" },
    { img: "/images/personas-brindando-cafe-lattitude.webp", alt: "Cafés compartidos sobre una mesa en Lattitude Coffee", name: "Grilled Cheese", coord: "PAN / QUESO / MANTEQUILLA", tag: "Comida / Confort", icon: "crosshair" },
  ],
} as const;

export const statement = {
  en: {
    eyebrow: "The idea behind Lattitude Coffee",
    heading: "Nothing here is here by accident.",
    body: "The space, the drinks and the small decisions around them are designed with a reason. A table you can actually work from. Power when you need it. Good internet. Natural ingredients. Coffee worth leaving the house for.",
    micrographic: "Nothing by accident",
  },
  es: {
    eyebrow: "La idea detrás de Lattitude Coffee",
    heading: "Nada aquí está por accidente.",
    body: "El espacio, las bebidas y las pequeñas decisiones detrás de ellas están diseñadas con una razón. Una mesa desde la que realmente puedes trabajar. Contactos cuando los necesitas. Buen internet. Ingredientes naturales. Café que vale la pena salir de casa a buscar.",
    micrographic: "Nada por accidente",
  },
} as const;

export const lab = {
  en: {
    eyebrow: "LATTITUDE LAB / Rotation",
    heading: "Keep the coordinates moving.",
    note: "A place for seasonal drinks, tests and combinations that earn a place on the menu. This section can change without changing the whole site.",
  },
  es: {
    eyebrow: "LATTITUDE LAB / Rotación",
    heading: "Mantén las coordenadas en movimiento.",
    note: "Un espacio para bebidas de temporada, pruebas y combinaciones que se ganan un lugar en el menú. Esta sección puede cambiar sin cambiar todo el sitio.",
  },
} as const;

export const labRows = {
  en: [
    { title: "Citrus Flat White", tag: "Coffee / Bright", icon: "crosshair" },
    { title: "Mango Lychee Flat White", tag: "Coffee / Experiment", icon: "star" },
    { title: "Protein Mocha", tag: "Coffee / In motion", icon: "crosshair" },
    { title: "Seasonal coordinate", tag: "Changes with the rotation", icon: "arrow" },
  ],
  es: [
    { title: "Citrus Flat White", tag: "Café / Fresco", icon: "crosshair" },
    { title: "Mango Lychee Flat White", tag: "Café / Experimento", icon: "star" },
    { title: "Protein Mocha", tag: "Café / En movimiento", icon: "crosshair" },
    { title: "Coordenada de temporada", tag: "Cambia con la rotación", icon: "arrow" },
  ],
} as const;

export const people = {
  en: {
    alt: "Iced matcha seen from above, surrounded by clear Lattitude cups on a black table",
    pill: "ROOM / ACTIVE",
    heading: "Built for people building things.",
    body: "You do not need a job title to belong here. Bring the laptop. Meet someone. Start something. Finish something. Stay for another coffee.",
    tags: ["Work", "Meetups", "Workshops", "Creatives", "Builders", "People with projects"],
    arrive: "Arrive",
    leave: "Leave motivated",
  },
  es: {
    alt: "Matcha frío visto desde arriba, rodeado de vasos transparentes de Lattitude sobre una mesa negra",
    pill: "SALA / ACTIVA",
    heading: "Hecho para gente que construye cosas.",
    body: "No necesitas un puesto de trabajo para pertenecer aquí. Trae la laptop. Conoce a alguien. Empieza algo. Termina algo. Quédate por otro café.",
    tags: ["Trabajo", "Encuentros", "Talleres", "Creativos", "Constructores", "Gente con proyectos"],
    arrive: "Llega",
    leave: "Sal motivado",
  },
} as const;

export const location = {
  en: {
    eyebrow: "Current position / Mérida",
    heading: "Find your way here.",
    addressLabel: "Address",
    address: "Paraiso Maya · Calle 16 A, between 15 A and 15 B · Mérida, Yucatán",
    phoneLabel: "Phone",
    phone: "+52 999 955 6212",
    hoursLabel: "Hours",
    hoursWeekday: "Monday–Friday · 9:00 AM–9:00 PM",
    hoursSaturday: "Saturday · 10:00 AM–6:00 PM",
    instagramLabel: "Instagram",
    googleMaps: "Google Maps",
    instagram: "Instagram",
    mapTitle: "Map showing Lattitude Coffee in Paraíso Maya, Mérida, Yucatán",
    coordEyebrow: "Lattitude Coffee / Exact coordinates",
  },
  es: {
    eyebrow: "Posición actual / Mérida",
    heading: "Encuentra tu camino aquí.",
    addressLabel: "Dirección",
    address: "Paraíso Maya · Calle 16 A, entre 15 A y 15 B · Mérida, Yucatán",
    phoneLabel: "Teléfono",
    phone: "+52 999 955 6212",
    hoursLabel: "Horario",
    hoursWeekday: "Lunes–Viernes · 9:00 AM–9:00 PM",
    hoursSaturday: "Sábado · 10:00 AM–6:00 PM",
    instagramLabel: "Instagram",
    googleMaps: "Google Maps",
    instagram: "Instagram",
    mapTitle: "Mapa con la ubicación de Lattitude Coffee en Paraíso Maya, Mérida, Yucatán",
    coordEyebrow: "Lattitude Coffee / Coordenadas exactas",
  },
} as const;

export const neighborhood = {
  en: {
    eyebrow: "The area / Paraíso Maya",
    heading: "In the north of Mérida, inside Paraíso Maya.",
    body: [
      "Lattitude Coffee is on Calle 16 A, between 15 A and 15 B, inside Paraíso Maya in the north of Mérida — a calm, residential pocket right off the Periférico and easy to reach by car from the north side of the city.",
      "There is street parking out front. Coming by rideshare? Set the destination to “Lattitude Coffee, Paraíso Maya.” We're open Monday to Friday 9:00 AM–9:00 PM and Saturday 10:00 AM–6:00 PM — no reservation, just walk in.",
    ],
  },
  es: {
    eyebrow: "La zona / Paraíso Maya",
    heading: "En el norte de Mérida, dentro de Paraíso Maya.",
    body: [
      "Lattitude Coffee está en Calle 16 A, entre 15 A y 15 B, dentro de Paraíso Maya, en el norte de Mérida — una zona residencial y tranquila, a un lado del Periférico y fácil de alcanzar en coche desde el norte de la ciudad.",
      "Puedes estacionarte sobre la calle. ¿Llegas en aplicación de transporte? Marca como destino «Lattitude Coffee, Paraíso Maya». Abrimos de lunes a viernes de 9:00 a 21:00 y los sábados de 10:00 a 18:00 — sin reservación, solo llega.",
    ],
  },
} as const;

export const faq = {
  en: {
    eyebrow: "Questions / Answered",
    heading: "Before you come by.",
    items: [
      {
        q: "Where is Lattitude Coffee?",
        a: "Paraiso Maya · Calle 16 A, between 15 A and 15 B · Mérida, Yucatán.",
      },
      {
        q: "What are your hours?",
        a: "Monday–Friday, 9:00 AM–9:00 PM. Saturday, 10:00 AM–6:00 PM.",
      },
      {
        q: "What does Lattitude Coffee serve?",
        a: "Specialty coffee, ceremonial matcha, cold brew, refreshers and food — natural ingredients first.",
      },
      {
        q: "Can I add protein to my drink?",
        a: "Yes. Natural, unflavored protein you can add to any drink on the menu — no fitness-shake taste, no upsell talk. Just ask at the counter.",
      },
      {
        q: "Is Lattitude Coffee good for working?",
        a: "Yes. Come with a laptop, a conversation or a half-finished idea. The space is built to stay comfortable while you get things done.",
      },
      {
        q: "Do you take reservations?",
        a: "No — Lattitude Coffee is walk-in only.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Cash and card.",
      },
      {
        q: "What is Lattitude Coffee × LET'S RIDE?",
        a: "An ongoing collaboration with the LET'S RIDE cycling community — coffee, ceremonial matcha and food for people who don't sit still.",
      },
      {
        q: "What is Lattitude Coffee × Vatten?",
        a: "An ongoing collaboration with Vatten Terapia Física, a physiotherapy and rehabilitation clinic in Mérida — coffee and food to recover on, after therapy.",
      },
    ],
  },
  es: {
    eyebrow: "Preguntas / Respondidas",
    heading: "Antes de venir.",
    items: [
      {
        q: "¿Dónde está Lattitude Coffee?",
        a: "Paraíso Maya · Calle 16 A, entre 15 A y 15 B · Mérida, Yucatán.",
      },
      {
        q: "¿Cuál es el horario?",
        a: "Lunes–Viernes, 9:00 AM–9:00 PM. Sábado, 10:00 AM–6:00 PM.",
      },
      {
        q: "¿Qué sirve Lattitude Coffee?",
        a: "Café de especialidad, matcha ceremonial, cold brew, refrescos y comida — ingredientes naturales primero.",
      },
      {
        q: "¿Puedo agregar proteína a mi bebida?",
        a: "Sí. Proteína natural, sin sabor, que puedes agregar a cualquier bebida del menú — sin sabor a shake fitness, sin venta forzada. Solo pregunta en la barra.",
      },
      {
        q: "¿Es buen lugar para trabajar?",
        a: "Sí. Ven con una laptop, una conversación o una idea a medias. El espacio está pensado para que te quedes cómodo mientras avanzas.",
      },
      {
        q: "¿Aceptan reservaciones?",
        a: "No — Lattitude Coffee es solo walk-in.",
      },
      {
        q: "¿Qué métodos de pago aceptan?",
        a: "Efectivo y tarjeta.",
      },
      {
        q: "¿Qué es Lattitude Coffee × LET'S RIDE?",
        a: "Una colaboración activa con la comunidad ciclista LET'S RIDE — café, matcha ceremonial y comida para gente que no se queda quieta.",
      },
      {
        q: "¿Qué es Lattitude Coffee × Vatten?",
        a: "Una colaboración activa con Vatten Terapia Física, una clínica de fisioterapia y rehabilitación en Mérida — café y comida para reponerte, después de terapia.",
      },
    ],
  },
} as const;

export const footer = {
  en: {
    copy: "A coffee shop for people in motion. Good coffee, ceremonial matcha, useful space and a point of view. Made with intention in Mérida, Yucatán.",
    exploreLabel: "Explore",
    concept: "Concept",
    drinks: "Drinks",
    menu: "Menu",
    people: "People",
    communities: "Communities",
    events: "Events",
    visit: "Visit",
    about: "About",
    connectLabel: "Connect",
    instagram: "Instagram",
    googleMaps: "Google Maps",
    pill: "NOTHING BY ACCIDENT",
    madeWith: "Made with intention.",
  },
  es: {
    copy: "Una cafetería para gente en movimiento. Buen café, matcha ceremonial, espacio útil y un punto de vista. Hecho con intención en Mérida, Yucatán.",
    exploreLabel: "Explorar",
    concept: "Concepto",
    drinks: "Bebidas",
    menu: "Menú",
    people: "Gente",
    communities: "Comunidades",
    events: "Eventos",
    visit: "Visítanos",
    about: "Nosotros",
    connectLabel: "Conecta",
    instagram: "Instagram",
    googleMaps: "Google Maps",
    pill: "NADA POR ACCIDENTE",
    madeWith: "Hecho con intención.",
  },
} as const;

export const foundersSeo = {
  en: {
    title: "About Lattitude Coffee — Specialty coffee shop in Mérida",
    description: "The story and intention behind Lattitude Coffee, a specialty coffee shop in Paraíso Maya, Mérida — good coffee, useful design and details that have a reason to exist.",
  },
  es: {
    title: "Nosotros — Lattitude Coffee · Cafetería de especialidad en Mérida",
    description: "La historia y la intención detrás de Lattitude Coffee, una cafetería de especialidad en Paraíso Maya, Mérida — buen café, diseño útil y detalles con una razón de ser.",
  },
} as const;

export const foundersHero = {
  en: {
    eyebrow: "PEOPLE / IN MOTION",
    heading: "Built in motion.",
    subhead: "Lattitude Coffee is a coffee shop for people who are building something — a table to work from, a coffee worth the trip, a place that gets the details right.",
    micro: ["STATUS / OPEN", "DIRECTION / FORWARD", "MADE WITH / INTENTION", "CURRENT POSITION / MÉRIDA"],
  },
  es: {
    eyebrow: "GENTE / EN MOVIMIENTO",
    heading: "Construido en movimiento.",
    subhead: "Lattitude Coffee es una cafetería para gente que está construyendo algo — una mesa desde donde trabajar, un café que valga la pena, un lugar que entiende los detalles.",
    micro: ["ESTADO / ABIERTO", "DIRECCIÓN / ADELANTE", "HECHO CON / INTENCIÓN", "POSICIÓN ACTUAL / MÉRIDA"],
  },
} as const;

export const foundersCommunity = {
  en: {
    eyebrow: "WHO THIS IS FOR",
    heading: "The people who show up are the point.",
    body: [
      "Entrepreneurs. Creatives. Students. Dancers between rehearsals. People passing through. Different jobs, similar momentum.",
      "Lattitude Coffee was built around the people who actually use it — not around an idea of what a coffee shop should look like.",
    ],
    micro: ["WORK MODE / ON", "ROOM / ACTIVE", "PEOPLE / BUILDING", "MOVEMENT / CONTINUOUS"],
  },
  es: {
    eyebrow: "PARA QUIÉN ES ESTO",
    heading: "La gente que llega es el punto.",
    body: [
      "Emprendedores. Creativos. Estudiantes. Bailarines entre ensayos. Gente de paso. Trabajos distintos, el mismo impulso.",
      "Lattitude Coffee se construyó alrededor de la gente que realmente lo usa — no alrededor de una idea de cómo debería verse una cafetería.",
    ],
    micro: ["MODO TRABAJO / ON", "SALA / ACTIVA", "GENTE / CONSTRUYENDO", "MOVIMIENTO / CONTINUO"],
  },
} as const;

export const foundersName = {
  en: {
    eyebrow: "ORIGIN / LATTE",
    heading: ["It started with latte.", "Then it went somewhere else."],
    body: "The name started as a word experiment around latte. LATTITUDE opened a much bigger idea: coordinates, places, movement, and the cultures we encounter along the way. Degrees, minutes and seconds became part of the visual language of the brand — not just as location data, but as a way to hide timing, recipes, movement and small pieces of information in plain sight.",
    micro: ["ORIGIN / LATTE", "POSITION / LATTITUDE", "DIRECTION / FORWARD", "CURRENT POSITION / MÉRIDA"],
  },
  es: {
    eyebrow: "ORIGEN / LATTE",
    heading: ["Empezó con latte.", "Después fue a otro lado."],
    body: "El nombre empezó como un experimento de palabras alrededor de latte. LATTITUDE abrió una idea mucho más grande: coordenadas, lugares, movimiento y las culturas que encontramos en el camino. Grados, minutos y segundos se volvieron parte del lenguaje visual de la marca — no solo como datos de ubicación, sino como una forma de esconder tiempos, recetas, movimiento y pequeñas piezas de información a plena vista.",
    micro: ["ORIGEN / LATTE", "POSICIÓN / LATTITUDE", "DIRECCIÓN / ADELANTE", "POSICIÓN ACTUAL / MÉRIDA"],
  },
} as const;

export const foundersOrigin = {
  en: {
    eyebrow: "HOW IT STARTED",
    heading: "Two people. No shortcuts.",
    body: "Lattitude Coffee started with two people who loved coffee before they knew how to make it well. They learned with help from a barista friend, one question at a time — and paid attention to everything else along the way: how spaces feel, how rhythm works, how small decisions add up. None of that is the interesting part. What happens here is.",
  },
  es: {
    eyebrow: "CÓMO EMPEZÓ",
    heading: "Dos personas. Sin atajos.",
    body: "Lattitude Coffee empezó con dos personas que amaban el café antes de saber prepararlo bien. Aprendieron con la ayuda de un amigo barista, una pregunta a la vez — y pusieron atención a todo lo demás en el camino: cómo se sienten los espacios, cómo funciona el ritmo, cómo se suman las pequeñas decisiones. Esa no es la parte interesante. Lo que pasa aquí, sí.",
  },
} as const;

export const foundersIntention = {
  en: {
    eyebrow: "MADE WITH INTENTION",
    heading: "The details should have a reason to exist.",
    body: [
      "A table should be comfortable because someone might work from it for hours. An outlet should be where you need it. The internet should work. The ingredients should make sense.",
      "That is not a campaign line. It is the filter behind every decision — so the time you spend here works a little better than the time before it.",
    ],
    img: "/images/barista-lattitude-cafe-especialidad.webp",
    alt: "Lattitude Coffee barista preparing specialty coffee at the espresso machine",
    micro: ["STANDARD / RISING", "STATUS / READY", "QUALITY / STANDARD", "SIGNAL / CLEAR"],
  },
  es: {
    eyebrow: "HECHO CON INTENCIÓN",
    heading: "Los detalles deben tener una razón para existir.",
    body: [
      "Una mesa debe ser cómoda porque alguien podría trabajar desde ahí por horas. Un contacto debe estar donde lo necesitas. El internet debe funcionar. Los ingredientes deben tener sentido.",
      "Eso no es una frase de campaña. Es el filtro detrás de cada decisión — para que el tiempo que pasas aquí funcione un poco mejor que el de antes.",
    ],
    img: "/images/barista-lattitude-cafe-especialidad.webp",
    alt: "Barista de Lattitude Coffee preparando café de especialidad en la máquina de espresso",
    micro: ["ESTÁNDAR / SUBIENDO", "ESTADO / LISTO", "CALIDAD / ESTÁNDAR", "SEÑAL / CLARA"],
  },
} as const;

export const foundersClosing = {
  en: {
    eyebrow: "CURRENT POSITION / MÉRIDA",
    heading: ["This isn't about where we've been.", "It's about where you're headed next."],
    supporting: "Coffee for people in motion. Made with intention in Mérida, Yucatán.",
    ctaVisit: "Visit Lattitude Coffee",
    ctaPopular: "See what people order most",
  },
  es: {
    eyebrow: "POSICIÓN ACTUAL / MÉRIDA",
    heading: ["Esto no se trata de dónde hemos estado.", "Se trata de hacia dónde vas tú ahora."],
    supporting: "Café para gente en movimiento. Hecho con intención en Mérida, Yucatán.",
    ctaVisit: "Visitar Lattitude Coffee",
    ctaPopular: "Ver lo que más se pide",
  },
} as const;

/* Community partner page — LET'S RIDE. Linked from the Communities hub. */
export const rideSeo = {
  en: {
    title: "Lattitude Coffee × LET'S RIDE",
    description: "Coffee, ceremonial matcha and food for the LET'S RIDE community — made for people who don't sit still.",
  },
  es: {
    title: "Lattitude Coffee × LET'S RIDE",
    description: "Café, matcha ceremonial y comida para la comunidad de LET'S RIDE — hecho para quienes no se quedan quietos.",
  },
} as const;

export const rideHero = {
  en: {
    eyebrow: "Lattitude Coffee × LET'S RIDE",
    heading: "Class ends. The rhythm doesn't.",
    subhead: "LET'S RIDE gets your legs moving to the beat. Lattitude Coffee keeps it going after — coffee, ceremonial matcha and food made for people who don't sit still.",
    micro: ["RHYTHM / CONTINUOUS", "STATUS / OPEN", "DIRECTION / FORWARD", "MOVEMENT / SHARED"],
    ctaFavorites: "See favorite drinks",
  },
  es: {
    eyebrow: "Lattitude Coffee × LET'S RIDE",
    heading: "La clase termina. El ritmo no.",
    subhead: "LET'S RIDE pone tus piernas en movimiento al ritmo de la clase. Lattitude Coffee lo sigue después — café, matcha ceremonial y comida para quienes no se quedan quietos.",
    micro: ["RITMO / CONTINUO", "ESTADO / ABIERTO", "DIRECCIÓN / ADELANTE", "MOVIMIENTO / COMPARTIDO"],
    ctaFavorites: "Ver bebidas favoritas",
  },
} as const;

export const rideDrinksSection = {
  en: {
    eyebrow: "LOVED BY THIS COMMUNITY",
    heading: "What the LET'S RIDE crowd orders most.",
    body: "No ranking, no guesswork — just what keeps showing up on the counter after class.",
  },
  es: {
    eyebrow: "AMADAS POR ESTA COMUNIDAD",
    heading: "Lo que más pide la comunidad de LET'S RIDE.",
    body: "Sin ranking ni adivinanzas — solo lo que sigue apareciendo en la barra después de clase.",
  },
} as const;

export const rideDrinks = {
  en: [
    { img: "/images/orange-tonic.webp", alt: "Orange Tonic drink", name: "Orange Tonic", coord: "ORANGE / TONIC / SODA", tag: "No coffee / Bright", icon: "star" },
    { img: "/images/vanilla-coldbrew-latte.webp", alt: "Vanilla Cold Brew Latte drink", name: "Vanilla Cold Brew Latte", coord: "COLD BREW / VANILLA / MILK", tag: "Coffee / Cold", icon: "star" },
    { img: "/images/mango-lychee-refresher.webp", alt: "Mango Lychee Refresher drink", name: "Mango Lychee Refresher", coord: "MANGO / LYCHEE / SODA", tag: "No coffee / Bright", icon: "star" },
    { img: "/images/protein-mocha.webp", alt: "Protein Mocha drink", name: "Protein Mocha", coord: "ESPRESSO / COCOA / PROTEIN", tag: "Coffee / Fuel", icon: "plus" },
    { img: "/images/matcha-horchata.webp", alt: "Matcha Horchata drink", name: "Matcha Horchata", coord: "MATCHA / HORCHATA / MILK", tag: "No coffee / Signature", icon: "crosshair" },
  ],
  es: [
    { img: "/images/orange-tonic.webp", alt: "Bebida Orange Tonic", name: "Orange Tonic", coord: "NARANJA / TÓNICA / SODA", tag: "Sin café / Fresco", icon: "star" },
    { img: "/images/vanilla-coldbrew-latte.webp", alt: "Bebida Vanilla Cold Brew Latte", name: "Vanilla Cold Brew Latte", coord: "COLD BREW / VAINILLA / LECHE", tag: "Café / Frío", icon: "star" },
    { img: "/images/mango-lychee-refresher.webp", alt: "Bebida Mango Lychee Refresher", name: "Mango Lychee Refresher", coord: "MANGO / LYCHEE / SODA", tag: "Sin café / Fresco", icon: "star" },
    { img: "/images/protein-mocha.webp", alt: "Bebida Protein Mocha", name: "Protein Mocha", coord: "ESPRESSO / CACAO / PROTEÍNA", tag: "Café / Energía", icon: "plus" },
    { img: "/images/matcha-horchata.webp", alt: "Bebida Matcha Horchata", name: "Matcha Horchata", coord: "MATCHA / HORCHATA / LECHE", tag: "Sin café / Firma", icon: "crosshair" },
  ],
} as const;

export const rideProtein = {
  en: {
    eyebrow: "ADD-ON / AVAILABLE",
    heading: "Protein, if you want it.",
    body: "Natural, unflavored protein you can add to any drink on this menu — no fitness-shake taste, no upsell talk. Just ask at the counter.",
  },
  es: {
    eyebrow: "EXTRA / DISPONIBLE",
    heading: "Proteína, si la quieres.",
    body: "Proteína natural, sin sabor, que puedes agregar a cualquier bebida del menú — sin sabor a shake, sin discurso de venta. Solo pídela en la barra.",
  },
} as const;

export const rideClosing = {
  en: {
    heading: "Ride day. Coffee day.",
    supporting: "Bring the whole class. Rhythm's better shared.",
    ctaDirections: "Get directions",
    ctaPopular: "See what people order most",
  },
  es: {
    heading: "Día de ride. Día de café.",
    supporting: "Trae a toda la clase. El ritmo se disfruta más en grupo.",
    ctaDirections: "Cómo llegar",
    ctaPopular: "Ver lo que más se pide",
  },
} as const;

export const rideWalk = {
  en: { eyebrow: "WALKING DISTANCE", badge: "1 MIN · 81M", note: "~1 min · 81m on foot from LET'S RIDE / FORTRESS", openLabel: "Open in Google Maps", mapTitle: "Walking route from LET'S RIDE / FORTRESS to Lattitude Coffee" },
  es: { eyebrow: "A UN PASO", badge: "1 MIN · 81 M", note: "~1 min · 81 m caminando desde LET'S RIDE / FORTRESS", openLabel: "Abrir en Google Maps", mapTitle: "Ruta caminando desde LET'S RIDE / FORTRESS hasta Lattitude Coffee" },
} as const;

export const rideBenefit = {
  en: {
    eyebrow: "BENEFIT / HOW IT WORKS",
    heading: "20% off, every visit.",
    body: "Show your LET'S RIDE coupon card when you order and get 20% off one drink per member, every time you visit.",
  },
  es: {
    eyebrow: "BENEFICIO / CÓMO FUNCIONA",
    heading: "20% de descuento, en cada visita.",
    body: "Muestra tu tarjeta de cupón de LET'S RIDE al ordenar y obtén 20% de descuento en una bebida por miembro, en cada visita.",
  },
} as const;

/* Community partner page — VATTEN (physical therapy & rehab). Linked from the Communities hub. */
export const vattenSeo = {
  en: {
    title: "Lattitude Coffee × Vatten",
    description: "Coffee and food for the Vatten Terapia Física community in Mérida — made for people recovering, rebuilding and getting back in motion.",
  },
  es: {
    title: "Lattitude Coffee × Vatten",
    description: "Café y comida para la comunidad de Vatten Terapia Física en Mérida — hecho para quienes se recuperan, se reconstruyen y vuelven al movimiento.",
  },
} as const;

export const vattenHero = {
  en: {
    eyebrow: "Lattitude Coffee × Vatten",
    heading: "Therapy ends. Recovery keeps going.",
    subhead: "Vatten Terapia Física works on physiotherapy, rehabilitation and prevention across Mérida. Lattitude Coffee is a small benefit for that community after a session — hydration, natural ingredients and a calm place to sit still while the body does the rest.",
    micro: ["RECOVERY / CONTINUOUS", "STATUS / OPEN", "DIRECTION / FORWARD", "MOVEMENT / SHARED"],
    ctaFavorites: "See favorite drinks",
  },
  es: {
    eyebrow: "Lattitude Coffee × Vatten",
    heading: "La terapia termina. La recuperación sigue.",
    subhead: "Vatten Terapia Física trabaja fisioterapia, rehabilitación y prevención en Mérida. Lattitude Coffee es un pequeño beneficio para esa comunidad después de una sesión — hidratación, ingredientes naturales y un lugar tranquilo para quedarte quieto mientras el cuerpo hace lo suyo.",
    micro: ["RECUPERACIÓN / CONTINUA", "ESTADO / ABIERTO", "DIRECCIÓN / ADELANTE", "MOVIMIENTO / COMPARTIDO"],
    ctaFavorites: "Ver bebidas favoritas",
  },
} as const;

export const vattenDrinksSection = {
  en: {
    eyebrow: "GOOD AFTER A SESSION",
    heading: "What to order on your way out.",
    body: "Nothing that works against recovery — hydration, natural ingredients and options that don't overdo the caffeine, so the body keeps doing its job while you enjoy something good.",
  },
  es: {
    eyebrow: "BUENO DESPUÉS DE UNA SESIÓN",
    heading: "Qué pedir al salir.",
    body: "Nada que le juegue en contra a la recuperación — hidratación, ingredientes naturales y opciones que no se pasan de cafeína, para que el cuerpo siga haciendo lo suyo mientras tú disfrutas algo rico.",
  },
} as const;

export const vattenDrinks = {
  en: [
    { img: "/images/matcha-horchata.webp", alt: "Matcha Horchata drink", name: "Matcha Horchata", coord: "MATCHA / HORCHATA / MILK", tag: "No coffee / Calm", icon: "crosshair" },
    { img: "/images/vanilla-coldbrew-latte.webp", alt: "Vanilla Cold Brew Latte drink", name: "Vanilla Cold Brew Latte", coord: "COLD BREW / VANILLA / MILK", tag: "Coffee / Cold", icon: "star" },
    { img: "/images/orange-tonic.webp", alt: "Orange Tonic drink", name: "Orange Tonic", coord: "ORANGE / TONIC / SODA", tag: "No coffee / Bright", icon: "star" },
    { img: "/images/protein-mocha.webp", alt: "Protein Mocha drink", name: "Protein Mocha", coord: "ESPRESSO / COCOA / PROTEIN", tag: "Coffee / Fuel", icon: "plus" },
    { img: "/images/mango-lychee-refresher.webp", alt: "Mango Lychee Refresher drink", name: "Mango Lychee Refresher", coord: "MANGO / LYCHEE / SODA", tag: "No coffee / Bright", icon: "star" },
  ],
  es: [
    { img: "/images/matcha-horchata.webp", alt: "Bebida Matcha Horchata", name: "Matcha Horchata", coord: "MATCHA / HORCHATA / LECHE", tag: "Sin café / Calma", icon: "crosshair" },
    { img: "/images/vanilla-coldbrew-latte.webp", alt: "Bebida Vanilla Cold Brew Latte", name: "Vanilla Cold Brew Latte", coord: "COLD BREW / VAINILLA / LECHE", tag: "Café / Frío", icon: "star" },
    { img: "/images/orange-tonic.webp", alt: "Bebida Orange Tonic", name: "Orange Tonic", coord: "NARANJA / TÓNICA / SODA", tag: "Sin café / Fresco", icon: "star" },
    { img: "/images/protein-mocha.webp", alt: "Bebida Protein Mocha", name: "Protein Mocha", coord: "ESPRESSO / CACAO / PROTEÍNA", tag: "Café / Energía", icon: "plus" },
    { img: "/images/mango-lychee-refresher.webp", alt: "Bebida Mango Lychee Refresher", name: "Mango Lychee Refresher", coord: "MANGO / LYCHEE / SODA", tag: "Sin café / Fresco", icon: "star" },
  ],
} as const;

export const vattenWellness = {
  en: {
    eyebrow: "ADD-ON / AVAILABLE",
    heading: "Protein, if your plan calls for it.",
    body: "Muscles rebuild on protein as much as on rest. Natural, unflavored, you can add it to any drink on this menu — no fitness-shake taste, no upsell talk. Just ask at the counter.",
  },
  es: {
    eyebrow: "EXTRA / DISPONIBLE",
    heading: "Proteína, si tu plan la pide.",
    body: "El músculo se reconstruye con proteína tanto como con descanso. Natural, sin sabor, la puedes agregar a cualquier bebida del menú — sin sabor a shake, sin discurso de venta. Solo pídela en la barra.",
  },
} as const;

export const vattenClosing = {
  en: {
    heading: "Therapy day. Coffee day.",
    supporting: "Bring your therapist. Recovery's better with good coffee.",
    ctaDirections: "Get directions",
    ctaPopular: "See what people order most",
  },
  es: {
    heading: "Día de terapia. Día de café.",
    supporting: "Trae a tu terapeuta. La recuperación se disfruta más con buen café.",
    ctaDirections: "Cómo llegar",
    ctaPopular: "Ver lo que más se pide",
  },
} as const;

export const vattenWalk = {
  en: { eyebrow: "WALKING DISTANCE", badge: "3 MIN · 220M", note: "~3 min · 220m on foot from Vatten Terapia Física", openLabel: "Open in Google Maps", mapTitle: "Walking route from Vatten Terapia Física to Lattitude Coffee" },
  es: { eyebrow: "A UN PASO", badge: "3 MIN · 220 M", note: "~3 min · 220 m caminando desde Vatten Terapia Física", openLabel: "Abrir en Google Maps", mapTitle: "Ruta caminando desde Vatten Terapia Física hasta Lattitude Coffee" },
} as const;

export const vattenBenefit = {
  en: {
    eyebrow: "HOW TO GET THERE",
    heading: "One step, two perks.",
    body: "Vatten and Lattitude Coffee are one block apart. Show your Woncards card and get 20% off a drink here, or pay $300 instead of $450 for your session at Vatten.",
    ctaMore: "See the benefits",
  },
  es: {
    eyebrow: "CÓMO LLEGAR",
    heading: "Un paso, dos beneficios.",
    body: "Vatten y Lattitude Coffee están a una cuadra. Muestra tu tarjeta Woncards y obtén 20% de descuento en una bebida aquí, o paga $300 en vez de $450 por tu sesión en Vatten.",
    ctaMore: "Ver los beneficios",
  },
} as const;

export const vattenDiscountLattitude = {
  en: {
    eyebrow: "COMING FROM VATTEN",
    heading: "20% off, every visit.",
    body: "Show your Woncards card and get 20% off one drink at Lattitude Coffee, every visit.",
  },
  es: {
    eyebrow: "SI VIENES DE VATTEN",
    heading: "20% de descuento, en cada visita.",
    body: "Muestra tu tarjeta Woncards y obtén 20% de descuento en una bebida en Lattitude Coffee, en cada visita.",
  },
} as const;

export const vattenReturnBenefit = {
  en: {
    eyebrow: "COMING FROM LATTITUDE",
    oldPrice: "$450",
    newPrice: "$300",
    unit: "/session",
    body: "Show your Woncards card at Vatten and pay $300 MXN instead of $450 for your session, every visit.",
  },
  es: {
    eyebrow: "SI VIENES DE LATTITUDE",
    oldPrice: "$450",
    newPrice: "$300",
    unit: "/sesión",
    body: "Muestra tu tarjeta Woncards en Vatten y paga $300 MXN en vez de $450 por tu sesión, en cada visita.",
  },
} as const;

/* Communities hub — directory of Lattitude Coffee's partner communities. */
export const communitiesSeo = {
  en: {
    title: "Communities — Lattitude Coffee",
    description: "The communities Lattitude Coffee partners with in Mérida — LET'S RIDE and Vatten Terapia Física — and how the cross-promotion works.",
  },
  es: {
    title: "Comunidades — Lattitude Coffee",
    description: "Las comunidades con las que colabora Lattitude Coffee en Mérida — LET'S RIDE y Vatten Terapia Física — y cómo funciona la publicidad cruzada.",
  },
} as const;

export const communitiesHero = {
  en: {
    eyebrow: "NETWORK / MÉRIDA",
    heading: "Communities in motion.",
    subhead: "Lattitude Coffee doesn't grow alone. We partner with communities that share the same idea — coffee for people in motion — whatever that motion looks like for them.",
    micro: ["STATUS / GROWING", "DIRECTION / FORWARD", "MADE WITH / INTENTION", "CURRENT POSITION / MÉRIDA"],
  },
  es: {
    eyebrow: "RED / MÉRIDA",
    heading: "Comunidades en movimiento.",
    subhead: "Lattitude Coffee no crece sola. Colaboramos con comunidades que comparten la misma idea — café para gente en movimiento — sea cual sea la forma que tome ese movimiento.",
    micro: ["ESTADO / CRECIENDO", "DIRECCIÓN / ADELANTE", "HECHO CON / INTENCIÓN", "POSICIÓN ACTUAL / MÉRIDA"],
  },
} as const;

export const communitiesIntro = {
  en: {
    eyebrow: "WHY PARTNER",
    heading: "Different motion, same idea.",
    body: [
      "Some communities move fast — a class, a ride, a workout. Others move slow and deliberate — recovery, therapy, prevention. Both end the same way: people looking for a good place to land.",
      "Each partner community gets its own page here, with the drinks and details that make sense for them — and every person who shows up with that community gets treated like they already belong.",
    ],
  },
  es: {
    eyebrow: "POR QUÉ COLABORAR",
    heading: "Movimiento distinto, misma idea.",
    body: [
      "Algunas comunidades se mueven rápido — una clase, un ride, un entrenamiento. Otras se mueven despacio y con intención — recuperación, terapia, prevención. Ambas terminan igual: gente buscando un buen lugar para aterrizar.",
      "Cada comunidad aliada tiene su propia página aquí, con las bebidas y detalles que tienen sentido para ella — y cualquier persona que llegue desde esa comunidad ya pertenece, desde que cruza la puerta.",
    ],
  },
} as const;

export const communitiesList = {
  en: [
    {
      slug: "letsride",
      name: "LET'S RIDE",
      kind: "Indoor cycling",
      tagline: "Class ends. The rhythm doesn't.",
      body: "LET'S RIDE is an indoor cycling community in Mérida — rhythm-based classes, group energy and a space to actually train. FORTRESS is its functional-training sub-community.",
      tags: ["Movement / Cardio", "Community / Active"],
      links: [
        { label: "Website", href: "https://www.letsridemerida.com/" },
        { label: "Instagram", href: "https://www.instagram.com/letsridemid/" },
        { label: "Fortress · Instagram", href: "https://www.instagram.com/fortressmerida/" },
      ],
    },
    {
      slug: "vatten",
      name: "VATTEN",
      kind: "Physical therapy & rehab",
      tagline: "Recovery has a rhythm too.",
      body: "Vatten Terapia Física works on physiotherapy, rehabilitation and prevention across Mérida, with personalized care focused on getting people back to pain-free movement.",
      tags: ["Movement / Recovery", "Community / Wellness"],
      links: [
        { label: "Book a session", href: "https://vattenmerida.site.agendapro.com/mx/sucursal/159438" },
        { label: "Instagram", href: "https://www.instagram.com/vattenterapia/" },
      ],
    },
  ],
  es: [
    {
      slug: "letsride",
      name: "LET'S RIDE",
      kind: "Ciclismo indoor",
      tagline: "La clase termina. El ritmo no.",
      body: "LET'S RIDE es una comunidad de ciclismo indoor en Mérida — clases al ritmo de la música, energía de grupo y un espacio para entrenar en serio. FORTRESS es su sub-comunidad de entrenamiento funcional.",
      tags: ["Movimiento / Cardio", "Comunidad / Activa"],
      links: [
        { label: "Sitio web", href: "https://www.letsridemerida.com/" },
        { label: "Instagram", href: "https://www.instagram.com/letsridemid/" },
        { label: "Fortress · Instagram", href: "https://www.instagram.com/fortressmerida/" },
      ],
    },
    {
      slug: "vatten",
      name: "VATTEN",
      kind: "Fisioterapia y rehabilitación",
      tagline: "La recuperación también tiene ritmo.",
      body: "Vatten Terapia Física trabaja fisioterapia, rehabilitación y prevención en Mérida, con atención personalizada enfocada en volver al movimiento sin dolor.",
      tags: ["Movimiento / Recuperación", "Comunidad / Bienestar"],
      links: [
        { label: "Agenda una sesión", href: "https://vattenmerida.site.agendapro.com/mx/sucursal/159438" },
        { label: "Instagram", href: "https://www.instagram.com/vattenterapia/" },
      ],
    },
  ],
} as const;

export const communitiesClosing = {
  en: {
    heading: "Know a community that fits?",
    supporting: "If your community already moves toward something — training, recovery, building, learning — there's probably a page here waiting to happen.",
    ctaInstagram: "Message us on Instagram",
  },
  es: {
    heading: "¿Conoces una comunidad que encaje?",
    supporting: "Si tu comunidad ya se mueve hacia algo — entrenar, recuperarse, construir, aprender — probablemente hay una página aquí esperando a pasar.",
    ctaInstagram: "Escríbenos por Instagram",
  },
} as const;

export const notFound = {
  en: {
    seoTitle: "404 — Lattitude Coffee",
    code: "404",
    eyebrow: "STATUS / NOT FOUND",
    heading: "Wrong coordinates.",
    body: "This page moved, or it was never here. Either way, you're not lost — just off the route.",
    cta: "Back to Lattitude Coffee",
    micro: ["STATUS / 404", "DIRECTION / HOME", "CURRENT POSITION / UNKNOWN"],
  },
  es: {
    seoTitle: "404 — Lattitude Coffee",
    code: "404",
    eyebrow: "ESTADO / NO ENCONTRADO",
    heading: "Coordenadas equivocadas.",
    body: "Esta página se movió, o nunca existió. De cualquier forma, no estás perdido — solo fuera de ruta.",
    cta: "Volver a Lattitude Coffee",
    micro: ["ESTADO / 404", "DIRECCIÓN / INICIO", "POSICIÓN ACTUAL / DESCONOCIDA"],
  },
} as const;

export const menuSeo = {
  en: {
    title: "Menu — Lattitude Coffee · Specialty coffee in Mérida",
    description: "The full Lattitude Coffee menu with prices: espresso drinks, cold brew, tonics, ceremonial matcha, refreshers, food and extras. House-made syrups, natural ingredients. Paraíso Maya, Mérida.",
  },
  es: {
    title: "Menú — Lattitude Coffee · Café de especialidad en Mérida",
    description: "El menú completo de Lattitude Coffee con precios: bebidas con espresso, cold brew, tonics, matcha ceremonial, refreshers, alimentos y extras. Jarabes hechos en casa, ingredientes naturales. Paraíso Maya, Mérida.",
  },
} as const;

export const menuHero = {
  en: {
    eyebrow: "MENU / 2026",
    heading: "The menu.",
    subhead: "Coffee for people in motion. Every drink here has a reason to be on this list — and every syrup is made in-house.",
    currency: "Prices in MXN",
  },
  es: {
    eyebrow: "MENÚ / 2026",
    heading: "El menú.",
    subhead: "Café para gente en movimiento. Cada bebida tiene una razón para estar en esta lista — y cada jarabe se hace en casa.",
    currency: "Precios en MXN",
  },
} as const;

type MenuItem = { name: string; price: number; coord: string; desc: string; signature?: boolean };
type MenuSection = { id: string; index: string; title: string; note: string; symbol: string; items: MenuItem[] };

export const menuSections: Record<Locale, MenuSection[]> = {
  es: [
    {
      id: "con-cafe", index: "01", title: "Con café", note: "Espresso · Frío · Filtrados", symbol: "/micrographic-symbols/sym-03.svg",
      items: [
        { name: "Espresso", price: 40, coord: "ESPRESSO", desc: "Un shot, sin distracciones. El punto de partida de todo lo demás." },
        { name: "Americano", price: 50, coord: "ESPRESSO / AGUA", desc: "Espresso alargado con agua caliente. Limpio y directo, para quedarte un rato." },
        { name: "Capuccino", price: 65, coord: "ESPRESSO / LECHE / ESPUMA", desc: "Espresso, leche vaporizada y una capa generosa de espuma. El clásico, bien hecho." },
        { name: "Flat white", price: 65, coord: "ESPRESSO / LECHE VAPORIZADA", desc: "Menos espuma, más café. Textura sedosa con el espresso al frente." },
        { name: "Latte", price: 65, coord: "ESPRESSO / LECHE", desc: "Espresso suave con leche vaporizada. Fácil de tomar, fácil de repetir." },
        { name: "Moka", price: 70, coord: "ESPRESSO / CHOCOLATE / LECHE", desc: "Espresso, chocolate y leche. Para cuando el día pide un poco más." },
        { name: "Espresso tonic", price: 70, coord: "ESPRESSO / AGUA TÓNICA", desc: "Espresso sobre agua tónica fría. Amargo, burbujeante y despierto." },
        { name: "Cold brew", price: 70, coord: "CAFÉ / AGUA FRÍA / TIEMPO", desc: "Café extraído en frío, sin prisa. Suave, redondo y con poca acidez." },
        { name: "Cold brew latte", price: 75, coord: "COLD BREW / LECHE", desc: "Nuestro cold brew con leche fría. Ligero, pero con carácter." },
        { name: "Caramel latte", price: 75, coord: "ESPRESSO / CARAMELO / LECHE", desc: "Latte con caramelo de la casa. Dulce, sin perder el café de vista." },
        { name: "Dirty horchata", price: 75, coord: "ESPRESSO / HORCHATA / LECHE", desc: "Horchata de la casa con un shot de espresso. La de siempre, en otras coordenadas.", signature: true },
        { name: "Orange tonic", price: 80, coord: "ESPRESSO / NARANJA / TÓNICA", desc: "Espresso, naranja y agua tónica. Cítrico, amargo y brillante.", signature: true },
        { name: "Mango lychee tonic", price: 80, coord: "ESPRESSO / MANGO LYCHEE / TÓNICA", desc: "Espresso sobre tónica con té de mango y lychee. Frutal, con el café al final." },
        { name: "Frutos rojos tonic", price: 80, coord: "ESPRESSO / FRUTOS ROJOS / TÓNICA", desc: "Espresso sobre tónica con té de frambuesa. Ácido, fresco y diferente." },
        { name: "Dirty matcha", price: 80, coord: "MATCHA / ESPRESSO / LECHE", desc: "Matcha y espresso en el mismo vaso. Dos ritmos, una sola bebida." },
        { name: "Dirty chai latte", price: 85, coord: "CHAI / ESPRESSO / LECHE", desc: "Chai de la casa, especiado y cálido, con un shot de espresso encima." },
        { name: "Filtrados", price: 85, coord: "CHEMEX / V60 / AEROPRESS", desc: "Tú eliges el método. Para probar el café tal como es." },
      ],
    },
    {
      id: "sin-cafe", index: "02", title: "Sin café", note: "Matcha · Té · Refreshers", symbol: "/micrographic-symbols/sym-06.svg",
      items: [
        { name: "Agua", price: 15, coord: "AGUA", desc: "Para seguir en movimiento." },
        { name: "Coca cola", price: 40, coord: "LATA / FRÍA", desc: "Fría, en lata. Sin más explicación." },
        { name: "Té / Infusión", price: 45, coord: "TÉ / AGUA CALIENTE", desc: "Té o infusión caliente. Pregunta en barra qué tenemos hoy." },
        { name: "Chocolate", price: 60, coord: "CHOCOLATE / LECHE", desc: "Chocolate con leche. Sin café, y sin tener que justificarlo." },
        { name: "London fog", price: 70, coord: "EARL GREY / VAINILLA / LECHE", desc: "Earl grey con vainilla sin azúcar y leche vaporizada. Calma en vaso." },
        { name: "Orange refresher", price: 75, coord: "NARANJA / AGUA TÓNICA", desc: "Naranja y agua tónica, bien frío. Ligero y cítrico." },
        { name: "Mango lychee refresher", price: 75, coord: "TÉ MANGO LYCHEE / TÓNICA", desc: "Té de mango y lychee con agua tónica. Frutal y brillante." },
        { name: "Frutos rojos refresher", price: 75, coord: "TÉ DE FRAMBUESA / TÓNICA", desc: "Té de frambuesa con agua tónica. Ácido, fresco, de color intenso." },
        { name: "Matcha latte", price: 75, coord: "MATCHA / LECHE", desc: "Matcha batido con leche. Energía tranquila, sin el golpe del café." },
        { name: "Chai latte", price: 80, coord: "CHAI / LECHE", desc: "Chai de la casa con leche. Canela, especias y nada de prisa." },
        { name: "Matcha horchata", price: 80, coord: "MATCHA / HORCHATA / LECHE", desc: "Matcha sobre horchata de la casa. Nuestra firma sin café.", signature: true },
      ],
    },
    {
      id: "alimentos", index: "03", title: "Alimentos", note: "Para que el día siga", symbol: "/micrographic-symbols/sym-14.svg",
      items: [
        { name: "Grilled cheese sandwich", price: 110, coord: "PAN / 3 QUESOS / PAPAS", desc: "Mezcla de tres quesos, dorado en plancha. Incluye papas." },
        { name: "Bagel italiano", price: 110, coord: "BAGEL / JAMÓN / PEPPERONI", desc: "Jamón, queso y pepperoni. Incluye papas." },
      ],
    },
  ],
  en: [
    {
      id: "coffee", index: "01", title: "Coffee", note: "Espresso · Cold · Filter", symbol: "/micrographic-symbols/sym-03.svg",
      items: [
        { name: "Espresso", price: 40, coord: "ESPRESSO", desc: "One shot, no distractions. The starting point for everything else." },
        { name: "Americano", price: 50, coord: "ESPRESSO / WATER", desc: "Espresso lengthened with hot water. Clean and direct, made for staying a while." },
        { name: "Capuccino", price: 65, coord: "ESPRESSO / MILK / FOAM", desc: "Espresso, steamed milk and a generous layer of foam. The classic, done right." },
        { name: "Flat white", price: 65, coord: "ESPRESSO / STEAMED MILK", desc: "Less foam, more coffee. Silky texture with the espresso up front." },
        { name: "Latte", price: 65, coord: "ESPRESSO / MILK", desc: "Smooth espresso with steamed milk. Easy to drink, easy to order again." },
        { name: "Moka", price: 70, coord: "ESPRESSO / CHOCOLATE / MILK", desc: "Espresso, chocolate and milk. For when the day asks for a little more." },
        { name: "Espresso tonic", price: 70, coord: "ESPRESSO / TONIC WATER", desc: "Espresso over cold tonic water. Bitter, bubbly and wide awake." },
        { name: "Cold brew", price: 70, coord: "COFFEE / COLD WATER / TIME", desc: "Coffee extracted cold, without rushing. Smooth, round and low in acidity." },
        { name: "Cold brew latte", price: 75, coord: "COLD BREW / MILK", desc: "Our cold brew with cold milk. Light, but with character." },
        { name: "Caramel latte", price: 75, coord: "ESPRESSO / CARAMEL / MILK", desc: "A latte with house-made caramel. Sweet, without losing sight of the coffee." },
        { name: "Dirty horchata", price: 75, coord: "ESPRESSO / HORCHATA / MILK", desc: "House-made horchata with a shot of espresso. The one you know, at new coordinates.", signature: true },
        { name: "Orange tonic", price: 80, coord: "ESPRESSO / ORANGE / TONIC", desc: "Espresso, orange and tonic water. Citrus, bitter and bright.", signature: true },
        { name: "Mango lychee tonic", price: 80, coord: "ESPRESSO / MANGO LYCHEE / TONIC", desc: "Espresso over tonic with mango lychee tea. Fruity, with the coffee at the finish." },
        { name: "Red berry tonic", price: 80, coord: "ESPRESSO / RED BERRIES / TONIC", desc: "Espresso over tonic with raspberry tea. Tart, fresh and a little different." },
        { name: "Dirty matcha", price: 80, coord: "MATCHA / ESPRESSO / MILK", desc: "Matcha and espresso in the same glass. Two rhythms, one drink." },
        { name: "Dirty chai latte", price: 85, coord: "CHAI / ESPRESSO / MILK", desc: "House-made chai, spiced and warm, with a shot of espresso on top." },
        { name: "Filter coffee", price: 85, coord: "CHEMEX / V60 / AEROPRESS", desc: "You pick the method. To taste the coffee exactly as it is." },
      ],
    },
    {
      id: "no-coffee", index: "02", title: "No coffee", note: "Matcha · Tea · Refreshers", symbol: "/micrographic-symbols/sym-06.svg",
      items: [
        { name: "Water", price: 15, coord: "WATER", desc: "To keep you moving." },
        { name: "Coca cola", price: 40, coord: "CAN / COLD", desc: "Cold, in a can. No further explanation." },
        { name: "Tea / Infusion", price: 45, coord: "TEA / HOT WATER", desc: "Hot tea or infusion. Ask at the counter what we have today." },
        { name: "Chocolate", price: 60, coord: "CHOCOLATE / MILK", desc: "Chocolate with milk. No coffee, and no need to justify it." },
        { name: "London fog", price: 70, coord: "EARL GREY / VANILLA / MILK", desc: "Earl grey with sugar-free vanilla and steamed milk. Calm in a cup." },
        { name: "Orange refresher", price: 75, coord: "ORANGE / TONIC WATER", desc: "Orange and tonic water, ice cold. Light and citrusy." },
        { name: "Mango lychee refresher", price: 75, coord: "MANGO LYCHEE TEA / TONIC", desc: "Mango lychee tea with tonic water. Fruity and bright." },
        { name: "Red berry refresher", price: 75, coord: "RASPBERRY TEA / TONIC", desc: "Raspberry tea with tonic water. Tart, fresh, deep in color." },
        { name: "Matcha latte", price: 75, coord: "MATCHA / MILK", desc: "Whisked matcha with milk. Calm energy, without the coffee kick." },
        { name: "Chai latte", price: 80, coord: "CHAI / MILK", desc: "House-made chai with milk. Cinnamon, spice and no rush at all." },
        { name: "Matcha horchata", price: 80, coord: "MATCHA / HORCHATA / MILK", desc: "Matcha over house-made horchata. Our coffee-free signature.", signature: true },
      ],
    },
    {
      id: "food", index: "03", title: "Food", note: "To keep the day going", symbol: "/micrographic-symbols/sym-14.svg",
      items: [
        { name: "Grilled cheese sandwich", price: 110, coord: "BREAD / 3 CHEESES / FRIES", desc: "A three-cheese blend, griddled golden. Comes with fries." },
        { name: "Italian bagel", price: 110, coord: "BAGEL / HAM / PEPPERONI", desc: "Ham, cheese and pepperoni. Comes with fries." },
      ],
    },
  ],
};

export const menuExtras = {
  en: {
    id: "extras", index: "04", title: "Extras", note: "Adjust your coordinates", symbol: "/micrographic-symbols/sym-08.svg",
    groups: [
      { group: "Sweeteners", items: [{ name: "Sugar-free vanilla", price: 10 }] },
      { group: "Milks", items: [{ name: "Oat milk", price: 15 }, { name: "Coconut milk", price: 15 }, { name: "Almond milk", price: 15 }] },
      { group: "Other extras", items: [{ name: "Extra espresso shot", price: 20 }, { name: "Protein scoop", price: 30 }] },
    ],
    milkNote: "Our base milk is lactose-free — swap it for oat, coconut or almond.",
    signatureLabel: "House signature",
  },
  es: {
    id: "extras", index: "04", title: "Extras", note: "Ajusta tu coordenada", symbol: "/micrographic-symbols/sym-08.svg",
    groups: [
      { group: "Endulzantes", items: [{ name: "Vainilla sin azúcar", price: 10 }] },
      { group: "Leches", items: [{ name: "Leche de avena", price: 15 }, { name: "Leche de coco", price: 15 }, { name: "Leche de almendra", price: 15 }] },
      { group: "Otros extras", items: [{ name: "Shot extra de espresso", price: 20 }, { name: "Scoop de proteína", price: 30 }] },
    ],
    milkNote: "Nuestra leche base es deslactosada — cámbiala por avena, coco o almendra.",
    signatureLabel: "Firma de la casa",
  },
} as const;

export const menuClosing = {
  en: {
    eyebrow: "HOUSE-MADE / NATURAL",
    heading: "Nothing here is here by accident.",
    body: "Our syrups are made in-house with natural ingredients. Horchata, chai, caramel — prepared here, not poured from a bottle.",
    ctaDirections: "Get directions",
    ctaHome: "Back to home",
  },
  es: {
    eyebrow: "HECHO EN CASA / NATURAL",
    heading: "Nada aquí está por accidente.",
    body: "Nuestros jarabes se hacen en casa, con ingredientes naturales. Horchata, chai, caramelo — preparados aquí, no servidos de una botella.",
    ctaDirections: "Cómo llegar",
    ctaHome: "Volver al inicio",
  },
} as const;

/* Unlisted promo page — Lattitude Coffee → Vatten consultation discount. noindex, out of the sitemap. */
export const vattenPromoSeo = {
  en: {
    title: "Your Vatten consultation for $300 — Lattitude Coffee",
    description: "Coming from Lattitude Coffee: your consultation at Vatten Terapia Física for $300 MXN instead of $450.",
  },
  es: {
    title: "Tu consulta en Vatten a $300 — Lattitude Coffee",
    description: "Si vienes de Lattitude Coffee: tu consulta en Vatten Terapia Física a $300 MXN en lugar de $450.",
  },
} as const;

export const vattenPromo = {
  en: {
    eyebrow: "LATTITUDE COFFEE → VATTEN",
    oldPrice: "$450",
    newPrice: "$300",
    unit: "/consultation",
    subhead: "Coming from Lattitude Coffee? Your consultation at Vatten costs $300 MXN instead of $450.",
    ctaBook: "Book at Vatten",
    ctaRoute: "See the route",
    micro: ["BENEFIT / ACTIVE", "SAVE / $150", "DISTANCE / 220 M"],
    aboutEyebrow: "WHAT IS VATTEN",
    aboutHeading: "Physical therapy, one block away.",
    aboutBody: "Physiotherapy, rehabilitation and injury prevention in Mérida.",
    aboutTags: ["Physiotherapy", "Rehabilitation", "Prevention"],
    stepsEyebrow: "HOW IT WORKS",
    steps: [
      { n: "01", title: "Book your consultation", body: "Schedule it directly with Vatten." },
      { n: "02", title: "Show your Woncards card", body: "At Vatten, before you pay." },
      { n: "03", title: "Pay $300", body: "Instead of $450. Every visit." },
    ],
    mapEyebrow: "ROUTE / ON FOOT",
    mapHeading: "3 minutes. Coffee in hand.",
    badge: "3 MIN · 220 M",
    from: "A / LATTITUDE COFFEE",
    to: "B / VATTEN",
    openLabel: "Open in Google Maps",
    mapTitle: "Walking route from Lattitude Coffee to Vatten Terapia Física",
  },
  es: {
    eyebrow: "LATTITUDE COFFEE → VATTEN",
    oldPrice: "$450",
    newPrice: "$300",
    unit: "/consulta",
    subhead: "¿Vienes de Lattitude Coffee? Tu consulta en Vatten cuesta $300 MXN en lugar de $450.",
    ctaBook: "Agendar en Vatten",
    ctaRoute: "Ver la ruta",
    micro: ["BENEFICIO / ACTIVO", "AHORRO / $150", "DISTANCIA / 220 M"],
    aboutEyebrow: "QUÉ ES VATTEN",
    aboutHeading: "Terapia física, a una cuadra.",
    aboutBody: "Fisioterapia, rehabilitación y prevención de lesiones en Mérida.",
    aboutTags: ["Fisioterapia", "Rehabilitación", "Prevención"],
    stepsEyebrow: "CÓMO FUNCIONA",
    steps: [
      { n: "01", title: "Agenda tu consulta", body: "Directo con Vatten." },
      { n: "02", title: "Muestra tu tarjeta Woncards", body: "En Vatten, antes de pagar." },
      { n: "03", title: "Paga $300", body: "En lugar de $450. En cada visita." },
    ],
    mapEyebrow: "RUTA / CAMINANDO",
    mapHeading: "3 minutos. Con el café en la mano.",
    badge: "3 MIN · 220 M",
    from: "A / LATTITUDE COFFEE",
    to: "B / VATTEN",
    openLabel: "Abrir en Google Maps",
    mapTitle: "Ruta caminando desde Lattitude Coffee hasta Vatten Terapia Física",
  },
} as const;

/* Loyalty card page: noindex, out of the sitemap. Live since 2026-10-20 (Lomu Studio API, see Loyalty.astro). */
export const loyaltySeo = {
  en: {
    title: "Loyalty card — Lattitude Coffee",
    description: "Every coffee counts. The Lattitude Coffee loyalty card — six visits, the next drink is on us.",
  },
  es: {
    title: "Tarjeta de lealtad — Lattitude Coffee",
    description: "Cada café cuenta. La tarjeta de lealtad de Lattitude Coffee — seis visitas, la siguiente bebida va por nuestra cuenta.",
  },
} as const;

export const loyalty = {
  en: {
    eyebrow: "LOYALTY / COORDINATES",
    heading: "Every coffee counts.",
    ctaJoin: "Get my card",
    celebrate: { stamp: "+1 stamp · {stamps} of {total}", full: "Card complete. Your next drink is on us." },
    preview: { label: "PREVIEW", title: "You don't have a card yet.", body: "This is how it will look. Create it in a minute and start collecting stamps.", holder: "Your name", level: "Not active yet", avatarCta: "Make your avatar", qr: "Your code will appear here", code: "— — —" },
    review: { text: "A Google review helps us more than you'd think.", button: "Rate us on Google" },
    // Add-to-home-screen invitation (2026-11-05): members only, until added or dismissed.
    homescreen: {
      eyebrow: "YOUR CARD, ONE TAP AWAY",
      title: "Add it to your Home Screen.",
      body: "Open it like an app, no QR or browser needed.",
      iosSteps: ["Tap Share {share}", "Choose “Add to Home Screen”", "Tap Add"],
      iosChromeSteps: ["Tap Share {share} in the address bar", "Choose “Add to Home Screen”", "Tap Add"],
      androidSteps: ["Open the browser menu ⋮", "Choose “Add to Home screen” or “Install app”", "Tap Add"],
      install: "Add to my Home Screen",
      dismiss: "Don't show again",
      done: "Done. Open your card from the Lattitude icon.",
      appName: "Lattitude",
    },
    share: { button: "Share my avatar", preparing: "Getting it ready…", eyebrow: "MY AVATAR", tagline: "Coffee for people in motion.", caption: "My avatar at @lattitudecoffee ☕ Coffee for people in motion.", saved: "Image saved and caption copied. Post it to your Story and tag @lattitudecoffee.", file: "my-lattitude-avatar.png" },
    // Stamp album (Lomu, 2026-10-26): shown only when Lomu sends card.album.
    album: {
      corner: "Open my {name}: {owned} of {total} stamps",
      cornerPacks: "{n} packs to open",
      cornerPack: "1 pack to open",
      blank: "Your first stamp",
      eyebrow: "Your collection",
      season: "Season · ends {date}",
      progress: "{owned} of {total}",
      left: "{n} stamps to go for your prize.",
      leftOne: "1 stamp to go for your prize.",
      toGo: "{n} to go to complete it.",
      toGoOne: "1 to go to complete it.",
      complete: "Collection complete!",
      packs: "You have {n} packs to open",
      packsOne: "You have 1 pack to open",
      packsSub: "Open it and pick your stamp.",
      packsGo: "Open",
      next: "{n} more visits to your next pack",
      nextOne: "1 more visit to your next pack",
      reward: "Collection prize",
      rewardDone: "You completed the collection! Ask for your prize at the counter.",
      missing: "Still missing",
      how: "How it works",
      howSteps: ["Every {every} stamps you get a pack with 3 stamps, face down.", "Pick one and stick it here. The others go back to the pile; you never get repeats.", "Your stamps aren't spent: your free drink stays the same.", "Tried the drink? Open its stamp and postmark it."],
      triedAsk: "Stamp as tried",
      tried: "Tried it",
      triedOn: "Tried on {date}",
      triedUndo: "Tap to undo",
      triedCount: "{n} tried",
      triedCountOne: "1 tried",
      triedLabel: "tried",
      triedError: "We couldn't save it. Try again.",
      triedNone: "None stamped yet. When you try one, tap its stamp to postmark it.",
      triedSome: "{n} of {owned} tried",
      triedPending: "{n} left to stamp",
      triedAll: "All stamped",
      askEyebrow: "New stamp",
      askTitle: "What did you order today?",
      askSub: "If it's in your passport, tap it to postmark it.",
      askSkip: "Something else / Not now",
      askDone: "Stamped!",
      howReward: "Complete the collection and take home: {reward}.",
      close: "Close",
      pack: "Pack",
      packOf: "Pack {i} of {n}",
      tapPack: "Tap the pack to open it.",
      openPack: "Open pack",
      three: "Three stamps.",
      two: "Two stamps.",
      last: "The last stamp!",
      lastSub: "Tap it to keep it.",
      flipHint: "Tap each one to flip it.",
      flipAll: "Flip all",
      choose: "Pick one.",
      chooseSub: "The others go back and may show up in another pack.",
      faceDown: "Face-down stamp. Flip it.",
      pick: "{title}. Pick it.",
      saving: "Saving…",
      paste: "Stick it in my passport",
      pasted: "You stuck {title}",
      done: "Collection complete! Your prize is waiting at the counter.",
      error: "We couldn't save it. Try again.",
    },
    signup: {
      eyebrow: "SIGN UP / 1 MINUTE",
      heading: "Your card, in a minute.",
      body: "Just what's needed. One name — whichever you like — your phone, your email and your birthday. Plus an avatar, if you feel like it.",
      nameLabel: "Name",
      nameHint: "However you want us to call you: just your first name or your full name.",
      namePlaceholder: "Mariana",
      phoneLabel: "Phone",
      phonePlaceholder: "999 123 4567",
      emailLabel: "Email",
      emailPlaceholder: "you@email.com",
      birthdayLabel: "Birthday",
      optional: "Optional",
      required: "Required",
      submit: "Create my card",
      privacy: "By signing up you accept our privacy notice.",
      privacyLink: "Privacy notice",
    },
    ctaMenu: "See the menu",
    micro: ["VISITS / 6", "REWARD / 1 DRINK", "EXPIRES / NEVER"],
    card: {
      label: "LOYALTY CARD",
      holderLabel: "Holder",
      levelSample: "Grano Nuevo", // first Lomu level, shown on the sample card
      holder: "Mariana López",
      codeLabel: "Member code",
      flipToBack: "Show my code",
      flipToFront: "Show stamps",
      code: "LT-4827-0619",
      count: "3",
      stampsTotal: 6, // Lomu program: 6 stamps (sample card)
      stampLabel: "Visit",
      rewardLabel: "Free drink",
    },
    avatar: {
      label: "Your avatar",
      hint: "Made from your name",
      parts: { head: "Hair", face: "Expression", facialHair: "Beard", accessories: "Accessories" },
      none: "None",
      random: "Random",
      reset: "Reset",
      credit: "Illustrations: Open Peeps by Pablo Stanley (CC0).",
    },
    stepsEyebrow: "HOW IT WORKS",
    steps: [
      { n: "01", title: "Sign up", body: "Here or at the counter, in a minute." },
      { n: "02", title: "Every drink adds one", body: "One coordinate per visit. That's it." },
      { n: "03", title: "Six coordinates", body: "The next drink is on us." },
    ],
    closingHeading: "Come back. Add one. Repeat.",
    closingBody: "A small way of saying thanks for making this your place.",
    // Live card (2026-10-20): the page talks to Lomu Studio's loyalty API.
    app: {
      consent: "I accept the privacy notice and want my card saved.",
      sending: "Creating your card…",
      errorGeneric: "Something went wrong. Please try again in a moment.",
      emailInvalid: "Check your email address.",
      phoneInvalid: "Enter your 10-digit phone number.",
      nameMissing: "Enter your name.",
      consentMissing: "Check the box to accept the privacy notice.",
      findSummary: "Already have a card?",
      tabNew: "Get a card",
      tabFind: "I have a card",
      findHeading: "Find your card.",
      findIntro: "With the email you signed up with. No passwords, no app.",
      heroFind: "I already have a card",
      findBody: "Enter the email you signed up with.",
      findButton: "Find my card",
      memberEyebrow: "YOUR CARD / ACTIVE",
      memberHeading: "Hi, {name}.",
      memberBody: "Show your code at the counter on every visit to add a coordinate.",
      memberReady: "Your card is full: ask for your free drink at the counter.",
      memberProgress: "{stamps} of {total}",
      showCode: "Show my code",
      levelLine: "Level {name} · card #{card}",
      notMe: "Not you? Sign out",
      pushAsk: "Notify me when I add stamps",
      pushOn: "Notifications on",
      pushOff: "Turn off",
      pushDenied: "Notifications are blocked for this site in your browser settings.",
      pushUnsupported: "To get notifications on iPhone, add this page to your Home Screen and open it from there.",
      inactive: "The loyalty card isn't active right now.",
      editAvatar: "Edit my avatar",
      saveAvatar: "Save avatar",
      avatarSaved: "Done, your avatar is saved on your card.",
    },
  },
  es: {
    eyebrow: "LEALTAD / COORDENADAS",
    heading: "Cada café cuenta.",
    ctaJoin: "Obtener mi tarjeta",
    celebrate: { stamp: "+1 sello · {stamps} de {total}", full: "Tarjeta completa. Tu siguiente bebida va por nuestra cuenta." },
    preview: { label: "VISTA PREVIA", title: "Aún no tienes tarjeta.", body: "Así se verá la tuya. Créala en un minuto y empieza a sumar sellos.", holder: "Tu nombre", level: "Sin activar", avatarCta: "Crea tu avatar", qr: "Tu código aparecerá aquí", code: "— — —" },
    review: { text: "Una reseña en Google nos ayuda más de lo que crees.", button: "Calificar en Google" },
    // Invitación a pantalla de inicio (2026-11-05): solo miembros, hasta que la agreguen o la descarten.
    homescreen: {
      eyebrow: "TU TARJETA, A UN TOQUE",
      title: "Agrégala a tu pantalla de inicio.",
      body: "Ábrela como una app, sin buscar el QR ni la página.",
      iosSteps: ["Toca Compartir {share}", "Elige “Agregar a inicio”", "Toca Agregar"],
      iosChromeSteps: ["Toca Compartir {share} en la barra de direcciones", "Elige “Agregar a inicio”", "Toca Agregar"],
      androidSteps: ["Abre el menú ⋮ del navegador", "Elige “Agregar a pantalla de inicio” o “Instalar app”", "Toca Agregar"],
      install: "Agregar a mi pantalla de inicio",
      dismiss: "No volver a mostrar",
      done: "Listo. Abre tu tarjeta desde el ícono de Lattitude.",
      appName: "Lattitude",
    },
    share: { button: "Compartir mi avatar", preparing: "Preparando…", eyebrow: "MI AVATAR", tagline: "Café para gente en movimiento.", caption: "Mi avatar de @lattitudecoffee ☕ Café para gente en movimiento.", saved: "Imagen guardada y texto copiado. Súbela a tu Story y etiqueta a @lattitudecoffee.", file: "mi-avatar-lattitude.png" },
    // Álbum de timbres (Lomu, 2026-10-26): solo aparece cuando Lomu manda card.album.
    album: {
      corner: "Abrir mi {name}: {owned} de {total} timbres",
      cornerPacks: "{n} sobres por abrir",
      cornerPack: "1 sobre por abrir",
      blank: "Tu primer timbre",
      eyebrow: "Tu colección",
      season: "Temporada · termina el {date}",
      progress: "{owned} de {total}",
      left: "Te faltan {n} timbres para tu premio.",
      leftOne: "Te falta 1 timbre para tu premio.",
      toGo: "Te faltan {n} para completarla.",
      toGoOne: "Te falta 1 para completarla.",
      complete: "¡Colección completa!",
      packs: "Tienes {n} sobres por abrir",
      packsOne: "Tienes 1 sobre por abrir",
      packsSub: "Ábrelo y elige tu timbre.",
      packsGo: "Abrir",
      next: "Te faltan {n} sellos para tu próximo sobre",
      nextOne: "Te falta 1 sello para tu próximo sobre",
      reward: "Premio de la colección",
      rewardDone: "¡Completaste la colección! Pide tu premio en caja.",
      missing: "Te falta",
      how: "Cómo funciona",
      howSteps: ["Cada {every} sellos ganas un sobre con 3 timbres boca abajo.", "Eliges uno y lo pegas aquí. Los otros regresan a la bolsa; nunca se repiten.", "Tus sellos no se gastan: tu bebida de cortesía sigue igual.", "¿Ya probaste la bebida? Abre su timbre y ponle el matasellos."],
      triedAsk: "Sellar como probada",
      tried: "Ya la probé",
      triedOn: "Probada el {date}",
      triedUndo: "Toca para desmarcar",
      triedCount: "{n} probadas",
      triedCountOne: "1 probada",
      triedLabel: "probada",
      triedError: "No pudimos guardarlo. Intenta de nuevo.",
      triedNone: "Aún no sellas ninguna. Cuando pruebes una, toca su timbre y séllala.",
      triedSome: "{n} de {owned} probadas",
      triedPending: "{n} por sellar",
      triedAll: "Todas selladas",
      askEyebrow: "Sello nuevo",
      askTitle: "¿Qué pediste hoy?",
      askSub: "Si está en tu pasaporte, tócala para sellarla.",
      askSkip: "Fue otra / Ahora no",
      askDone: "¡Sellada!",
      howReward: "Completa la colección y llévate: {reward}.",
      close: "Cerrar",
      pack: "Sobre",
      packOf: "Sobre {i} de {n}",
      tapPack: "Toca el sobre para abrirlo.",
      openPack: "Abrir sobre",
      three: "Tres timbres.",
      two: "Dos timbres.",
      last: "¡El último timbre!",
      lastSub: "Tócalo para quedártelo.",
      flipHint: "Toca cada uno para voltearlo.",
      flipAll: "Voltear todos",
      choose: "Elige uno.",
      chooseSub: "Los otros regresan a la bolsa y te pueden salir en otro sobre.",
      faceDown: "Timbre boca abajo. Voltear.",
      pick: "{title}. Elegir.",
      saving: "Guardando…",
      paste: "Pegar en mi pasaporte",
      pasted: "Pegaste {title}",
      done: "¡Colección completa! Tu premio te espera en caja.",
      error: "No se pudo guardar. Intenta de nuevo.",
    },
    signup: {
      eyebrow: "REGISTRO / 1 MINUTO",
      heading: "Tu tarjeta, en un minuto.",
      body: "Solo lo necesario. Un nombre — el que quieras —, tu teléfono, tu correo y tu cumpleaños. Y un avatar, si te late.",
      nameLabel: "Nombre",
      nameHint: "Como quieras que te llamemos: solo tu nombre o completo.",
      namePlaceholder: "Mariana",
      phoneLabel: "Teléfono",
      phonePlaceholder: "999 123 4567",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "tu@correo.com",
      birthdayLabel: "Cumpleaños",
      optional: "Opcional",
      required: "Obligatorio",
      submit: "Crear mi tarjeta",
      privacy: "Al registrarte aceptas nuestro aviso de privacidad.",
      privacyLink: "Aviso de privacidad",
    },
    ctaMenu: "Ver el menú",
    micro: ["VISITAS / 6", "RECOMPENSA / 1 BEBIDA", "VENCE / NUNCA"],
    card: {
      label: "TARJETA DE LEALTAD",
      holderLabel: "Titular",
      levelSample: "Grano Nuevo", // primer nivel de Lomu, en la tarjeta de muestra
      holder: "Mariana López",
      codeLabel: "Código de miembro",
      flipToBack: "Ver mi código",
      flipToFront: "Ver sellos",
      code: "LT-4827-0619",
      count: "3",
      stampsTotal: 6, // Lomu program: 6 stamps (sample card)
      stampLabel: "Visita",
      rewardLabel: "Bebida de cortesía",
    },
    avatar: {
      label: "Tu avatar",
      hint: "Sale de tu nombre",
      parts: { head: "Peinado", face: "Expresión", facialHair: "Barba", accessories: "Accesorios" },
      none: "Ninguno",
      random: "Aleatorio",
      reset: "Restablecer",
      credit: "Ilustraciones: Open Peeps de Pablo Stanley (CC0).",
    },
    stepsEyebrow: "CÓMO FUNCIONA",
    steps: [
      { n: "01", title: "Regístrate", body: "Aquí o en barra, en un minuto." },
      { n: "02", title: "Cada bebida suma una", body: "Una coordenada por visita. Así de simple." },
      { n: "03", title: "Seis coordenadas", body: "La siguiente bebida va por nuestra cuenta." },
    ],
    closingHeading: "Vuelve. Suma. Repite.",
    closingBody: "Una forma pequeña de agradecerte que este sea tu lugar.",
    // Tarjeta real (2026-10-20): la página usa la API de lealtad de Lomu Studio.
    app: {
      consent: "Acepto el aviso de privacidad y que guarden mi tarjeta.",
      sending: "Creando tu tarjeta…",
      errorGeneric: "Algo salió mal. Intenta de nuevo en un momento.",
      emailInvalid: "Revisa tu correo electrónico.",
      phoneInvalid: "Escribe tu teléfono a 10 dígitos.",
      nameMissing: "Escribe tu nombre.",
      consentMissing: "Marca la casilla para aceptar el aviso de privacidad.",
      findSummary: "¿Ya tienes tarjeta?",
      tabNew: "Crear tarjeta",
      tabFind: "Ya tengo tarjeta",
      findHeading: "Encuentra tu tarjeta.",
      findIntro: "Con el correo con el que te registraste. Sin contraseñas, sin app.",
      heroFind: "Ya tengo tarjeta",
      findBody: "Escribe el correo con el que te registraste.",
      findButton: "Buscar mi tarjeta",
      memberEyebrow: "TU TARJETA / ACTIVA",
      memberHeading: "Hola, {name}.",
      memberBody: "Muestra tu código en caja en cada visita para sumar una coordenada.",
      memberReady: "Tu tarjeta está completa: pide tu bebida gratis en caja.",
      memberProgress: "{stamps} de {total}",
      showCode: "Ver mi código",
      levelLine: "Nivel {name} · tarjeta #{card}",
      notMe: "¿No eres tú? Cerrar sesión",
      pushAsk: "Avísame cuando sume sellos",
      pushOn: "Avisos activados",
      pushOff: "Desactivar",
      pushDenied: "Los avisos están bloqueados para este sitio en los ajustes de tu navegador.",
      pushUnsupported: "Para recibir avisos en iPhone, agrega esta página a tu pantalla de inicio y ábrela desde ahí.",
      inactive: "La tarjeta de lealtad no está activa por ahora.",
      editAvatar: "Editar mi avatar",
      saveAvatar: "Guardar avatar",
      avatarSaved: "Listo, tu avatar quedó guardado en tu tarjeta.",
    },
  },
} as const;

/* Longitude — Lattitude's direct delivery: order direct, we make it when we arrive. Unlisted proposal page. */
export const longitude = {
  es: {
    seo: {
      title: "Longitude by Lattitude Coffee — Lo preparamos al llegar",
      description: "Pide directo a Lattitude Coffee: llegamos a tu ubicación en Mérida y preparamos tus bebidas ahí mismo. Precio de barra, sin comisión de app.",
    },
    hero: {
      eyebrow: "Longitude by Lattitude",
      heading: "Recién hecho, donde estés.",
      subhead: "Mándanos tu ubicación por WhatsApp. Llegamos y preparamos tus bebidas al momento, al precio de la barra.",
      ctaOrder: "Armar mi pedido",
      ctaHow: "Cómo funciona",
      latLabel: "LAT / LATTITUDE",
      longLabel: "LONG / TU UBICACIÓN",
      micro: ["APPS / HIELO DERRETIDO, ESPUMA CAÍDA", "LONGITUDE / RECIÉN HECHA, PRECIO DE BARRA"],
    },
    concept: {
      eyebrow: "Una coordenada necesita dos números",
      heading: "La latitud te dice dónde está la tienda. La longitud, hasta dónde va el café.",
      body: "Lattitude siempre ha sido un punto fijo en Paraíso Maya. Longitude es la otra mitad de la coordenada: la misma barra, las mismas recetas, en movimiento hacia ti.",
      micrographic: "21.0198° N · tu longitud",
    },
    how: {
      heading: "Cómo funciona",
      steps: [
        { n: "01", title: "Mándanos tu pedido y tu ubicación", body: "Por WhatsApp, como le escribirías a un amigo. Te confirmamos a qué hora llegamos." },
        { n: "02", title: "Salimos con todo para prepararlo", body: "Café recién molido, leche, hielo y la máquina. Nada sale hecho de la tienda." },
        { n: "03", title: "Llegamos y lo preparamos frente a ti", body: "Tu bebida se hace en tu punto del mapa. La espuma, el hielo y la temperatura llegan como deben." },
      ],
    },
    compare: {
      eyebrow: "Delivery de app vs. Longitude",
      heading: "Precio de barra. Sin comisión de app.",
      body: "Las apps cobran una comisión al negocio, y casi siempre termina en tu precio. Pedir directo nos deja cobrarte lo mismo que en la barra y gastar ese margen en lo que importa: que llegue perfecto.",
      appLabel: "App de delivery",
      ownLabel: "Longitude",
      rows: [
        { k: "Precio", app: "Más alto para cubrir la comisión", own: "El mismo que en la barra" },
        { k: "Cuándo se prepara", app: "Antes de salir de la tienda", own: "Al llegar, frente a ti" },
        { k: "Cómo llega", app: "Hielo derretido, espuma baja", own: "Recién hecha" },
        { k: "Quién la entrega", app: "Un repartidor", own: "Un barista de Lattitude" },
      ],
    },
    fresh: {
      eyebrow: "LO QUE MEJOR LLEGA",
      heading: "Las que nunca pedirías por app.",
      body: "Las bebidas con espuma, capas o hielo son las que peor viajan. Con Longitude son las que mejor llegan.",
    },
    who: {
      heading: "Para cuándo",
      items: [
        { title: "La junta de las 10", body: "Café para toda la oficina, hecho en la sala, sin que nadie salga." },
        { title: "Domingo con visitas", body: "Brunch en casa con bebidas de barra, sin cargar diez vasos en el carro." },
        { title: "Un evento pequeño", body: "Cumpleaños, lanzamientos, sesiones de fotos: una barra que llega y se va." },
      ],
    },
    passport: {
      eyebrow: "PASAPORTE DEL MENÚ",
      heading: "Tu longitud también sella.",
      body: "Cada pedido de Longitude cuenta en tu tarjeta de lealtad. El barista lleva tu sello con el café.",
      cta: "Ver mi tarjeta",
    },
    faq: {
      eyebrow: "Preguntas / Respondidas",
      heading: "Antes de pedir",
      items: [
        { q: "¿Hasta dónde llegan?", a: "Empezamos por la zona norte de Mérida, alrededor de Paraíso Maya. Mándanos tu ubicación y te confirmamos si llegamos y a qué hora." },
        { q: "¿Cuesta más que en la tienda?", a: "No. Las bebidas cuestan lo mismo que en la barra. Si hay costo de traslado, te lo decimos antes de confirmar." },
        { q: "¿Con cuánto tiempo pido?", a: "Para pedidos grandes, con un día de anticipación. Para algo cercano y pequeño, escríbenos y vemos si podemos salir hoy." },
        { q: "¿Qué bebidas puedo pedir?", a: "Las del menú que se preparan en barra: espresso, lattes, cold brew, matcha y refrescos. Te decimos cuáles están disponibles al confirmar." },
      ],
    },
    closing: {
      heading: "Mándanos tu ubicación. Nosotros ponemos el café.",
      supporting: "Longitude by Lattitude Coffee. Mismo café, más lejos.",
      ctaOrder: "Armar mi pedido",
      ctaMenu: "Ver el menú",
      whatsappText: "Hola, quiero pedir Longitude. Mi ubicación es:",
    },
  },
  en: {
    seo: {
      title: "Longitude by Lattitude Coffee — Made when we arrive",
      description: "Order direct from Lattitude Coffee: we come to your location in Mérida and make your drinks right there. Bar prices, no app fees.",
    },
    hero: {
      eyebrow: "Longitude by Lattitude",
      heading: "Fresh-made, wherever you are.",
      subhead: "Send us your location on WhatsApp. We arrive and make your drinks on the spot, at bar prices.",
      ctaOrder: "Build my order",
      ctaHow: "How it works",
      latLabel: "LAT / LATTITUDE",
      longLabel: "LONG / YOUR LOCATION",
      micro: ["APPS / MELTED ICE, FLAT FOAM", "LONGITUDE / FRESHLY MADE, BAR PRICE"],
    },
    concept: {
      eyebrow: "A coordinate needs two numbers",
      heading: "Latitude tells you where the shop is. Longitude, how far the coffee goes.",
      body: "Lattitude has always been a fixed point in Paraíso Maya. Longitude is the other half of the coordinate: the same bar, the same recipes, moving toward you.",
      micrographic: "21.0198° N · your longitude",
    },
    how: {
      heading: "How it works",
      steps: [
        { n: "01", title: "Send us your order and location", body: "On WhatsApp, like you'd text a friend. We confirm when we'll arrive." },
        { n: "02", title: "We head out with everything to make it", body: "Freshly ground coffee, milk, ice and the machine. Nothing leaves the shop pre-made." },
        { n: "03", title: "We arrive and make it in front of you", body: "Your drink is made at your point on the map. Foam, ice and temperature arrive the way they should." },
      ],
    },
    compare: {
      eyebrow: "App delivery vs. Longitude",
      heading: "Bar prices. No app fees.",
      body: "Apps charge the business a commission, and it almost always ends up in your price. Ordering direct lets us charge you what the bar does and spend that margin on what matters: arriving perfect.",
      appLabel: "Delivery app",
      ownLabel: "Longitude",
      rows: [
        { k: "Price", app: "Higher to cover the commission", own: "Same as the bar" },
        { k: "When it's made", app: "Before it leaves the shop", own: "On arrival, in front of you" },
        { k: "How it arrives", app: "Melted ice, flat foam", own: "Freshly made" },
        { k: "Who brings it", app: "A courier", own: "A Lattitude barista" },
      ],
    },
    fresh: {
      eyebrow: "WHAT ARRIVES BEST",
      heading: "The ones you'd never order on an app.",
      body: "Drinks with foam, layers or ice travel worst. With Longitude, they arrive best.",
    },
    who: {
      heading: "For when",
      items: [
        { title: "The 10 a.m. meeting", body: "Coffee for the whole office, made in the room, nobody has to leave." },
        { title: "Sunday with guests", body: "Brunch at home with bar drinks, without carrying ten cups in the car." },
        { title: "A small event", body: "Birthdays, launches, photo shoots: a bar that shows up and leaves." },
      ],
    },
    passport: {
      eyebrow: "MENU PASSPORT",
      heading: "Your longitude stamps too.",
      body: "Every Longitude order counts on your loyalty card. The barista brings your stamp with the coffee.",
      cta: "See my card",
    },
    faq: {
      eyebrow: "Questions / Answered",
      heading: "Before you order",
      items: [
        { q: "How far do you go?", a: "We're starting in north Mérida, around Paraíso Maya. Send us your location and we'll confirm whether we can make it and when." },
        { q: "Does it cost more than the shop?", a: "No. Drinks cost the same as at the bar. If there's a travel fee, we tell you before confirming." },
        { q: "How far ahead should I order?", a: "For large orders, a day ahead. For something small and nearby, text us and we'll see if we can head out today." },
        { q: "Which drinks can I order?", a: "The bar drinks on the menu: espresso, lattes, cold brew, matcha and refreshers. We'll tell you what's available when we confirm." },
      ],
    },
    closing: {
      heading: "Send us your location. We'll bring the coffee.",
      supporting: "Longitude by Lattitude Coffee. Same coffee, further out.",
      ctaOrder: "Build my order",
      ctaMenu: "See the menu",
      whatsappText: "Hi, I'd like to order Longitude. My location is:",
    },
  },
} as const;

export const longitudeDrinks = {
  es: [
    { img: "/images/flat-white.webp", alt: "Flat white con arte latte", name: "Flat White", coord: "ESPRESSO / LECHE / MICROESPUMA", tag: "Espuma / Al llegar", icon: "star" },
    { img: "/images/matcha-horchata.webp", alt: "Bebida Matcha Horchata", name: "Matcha Horchata", coord: "MATCHA / HORCHATA / LECHE", tag: "Capas / Firma", icon: "crosshair" },
    { img: "/images/orange-tonic.webp", alt: "Bebida Orange Tonic", name: "Orange Tonic", coord: "NARANJA / TÓNICA / SODA", tag: "Burbuja / Hielo", icon: "star" },
    { img: "/images/dirty-horchata.webp", alt: "Bebida Dirty Horchata", name: "Dirty Horchata", coord: "ESPRESSO / HORCHATA / HIELO", tag: "Capas / Hielo", icon: "plus" },
    { img: "/images/mango-lychee-refresher.webp", alt: "Bebida Mango Lychee Refresher", name: "Mango Lychee Refresher", coord: "MANGO / LYCHEE / SODA", tag: "Burbuja / Fresco", icon: "star" },
  ],
  en: [
    { img: "/images/flat-white.webp", alt: "Flat white with latte art", name: "Flat White", coord: "ESPRESSO / MILK / MICROFOAM", tag: "Foam / On arrival", icon: "star" },
    { img: "/images/matcha-horchata.webp", alt: "Matcha Horchata drink", name: "Matcha Horchata", coord: "MATCHA / HORCHATA / MILK", tag: "Layers / Signature", icon: "crosshair" },
    { img: "/images/orange-tonic.webp", alt: "Orange Tonic drink", name: "Orange Tonic", coord: "ORANGE / TONIC / SODA", tag: "Fizz / Ice", icon: "star" },
    { img: "/images/dirty-horchata.webp", alt: "Dirty Horchata drink", name: "Dirty Horchata", coord: "ESPRESSO / HORCHATA / ICE", tag: "Layers / Ice", icon: "plus" },
    { img: "/images/mango-lychee-refresher.webp", alt: "Mango Lychee Refresher drink", name: "Mango Lychee Refresher", coord: "MANGO / LYCHEE / SODA", tag: "Fizz / Fresh", icon: "star" },
  ],
} as const;

/* Longitude menu: cold brew based, cold drinks only, almost no food. Prices match the bar menu where
   the drink exists there; items marked `draft` are new and their price still needs confirming. */
type LongitudeItem = { id: string; name: string; price: number; coord: string; desc: string; signature?: boolean; draft?: boolean };
type LongitudeSection = { id: string; index: string; title: string; note: string; symbol: string; items: LongitudeItem[] };

export const longitudeMenu: Record<Locale, LongitudeSection[]> = {
  es: [
    {
      id: "cold-brew", index: "01", title: "Cold brew", note: "La base de todo", symbol: "/micrographic-symbols/sym-03.svg",
      items: [
        { id: "cold-brew", name: "Cold brew", price: 70, coord: "CAFÉ / AGUA FRÍA / TIEMPO", desc: "Extraído en frío, sin prisa. Suave, redondo y con poca acidez." },
        { id: "cold-brew-latte", name: "Cold brew latte", price: 75, coord: "COLD BREW / LECHE", desc: "Nuestro cold brew con leche fría. Ligero, pero con carácter." },
        { id: "vanilla-cold-brew-latte", name: "Vanilla cold brew latte", price: 85, coord: "COLD BREW / VAINILLA / LECHE", desc: "Cold brew latte con vainilla sin azúcar. El favorito para la oficina.", draft: true },
        { id: "cold-brew-horchata", name: "Cold brew horchata", price: 75, coord: "COLD BREW / HORCHATA", desc: "Horchata de la casa con cold brew encima. Nuestra firma, en versión viajera.", signature: true, draft: true },
        { id: "orange-cold-brew-tonic", name: "Orange cold brew tonic", price: 80, coord: "COLD BREW / NARANJA / TÓNICA", desc: "Cold brew sobre tónica y naranja. Cítrico, amargo y con burbuja.", signature: true, draft: true },
      ],
    },
    {
      id: "frias-sin-cafe", index: "02", title: "Sin café", note: "Frías también", symbol: "/micrographic-symbols/sym-06.svg",
      items: [
        { id: "matcha-horchata", name: "Matcha horchata", price: 80, coord: "MATCHA / HORCHATA / LECHE", desc: "Matcha sobre horchata de la casa. Nuestra firma sin café.", signature: true },
        { id: "mango-lychee-refresher", name: "Mango lychee refresher", price: 75, coord: "TÉ MANGO LYCHEE / TÓNICA", desc: "Té de mango y lychee con agua tónica. Frutal y brillante." },
        { id: "orange-refresher", name: "Orange refresher", price: 75, coord: "NARANJA / AGUA TÓNICA", desc: "Naranja y agua tónica, bien frío. Ligero y cítrico." },
      ],
    },
    {
      id: "acompanar", index: "03", title: "Para acompañar", note: "Poquito, y bueno", symbol: "/micrographic-symbols/sym-14.svg",
      items: [
        { id: "galleta", name: "Galleta de la casa", price: 45, coord: "MANTEQUILLA / CHOCOLATE", desc: "Una galleta grande para el café de la tarde.", draft: true },
      ],
    },
  ],
  en: [
    {
      id: "cold-brew", index: "01", title: "Cold brew", note: "The base of it all", symbol: "/micrographic-symbols/sym-03.svg",
      items: [
        { id: "cold-brew", name: "Cold brew", price: 70, coord: "COFFEE / COLD WATER / TIME", desc: "Extracted cold, without rushing. Smooth, round and low in acidity." },
        { id: "cold-brew-latte", name: "Cold brew latte", price: 75, coord: "COLD BREW / MILK", desc: "Our cold brew with cold milk. Light, but with character." },
        { id: "vanilla-cold-brew-latte", name: "Vanilla cold brew latte", price: 85, coord: "COLD BREW / VANILLA / MILK", desc: "Cold brew latte with sugar-free vanilla. The office favorite.", draft: true },
        { id: "cold-brew-horchata", name: "Cold brew horchata", price: 75, coord: "COLD BREW / HORCHATA", desc: "House-made horchata topped with cold brew. Our signature, travel edition.", signature: true, draft: true },
        { id: "orange-cold-brew-tonic", name: "Orange cold brew tonic", price: 80, coord: "COLD BREW / ORANGE / TONIC", desc: "Cold brew over tonic and orange. Citrus, bitter and bubbly.", signature: true, draft: true },
      ],
    },
    {
      id: "cold-no-coffee", index: "02", title: "No coffee", note: "Cold as well", symbol: "/micrographic-symbols/sym-06.svg",
      items: [
        { id: "matcha-horchata", name: "Matcha horchata", price: 80, coord: "MATCHA / HORCHATA / MILK", desc: "Matcha over house-made horchata. Our coffee-free signature.", signature: true },
        { id: "mango-lychee-refresher", name: "Mango lychee refresher", price: 75, coord: "MANGO LYCHEE TEA / TONIC", desc: "Mango lychee tea with tonic water. Fruity and bright." },
        { id: "orange-refresher", name: "Orange refresher", price: 75, coord: "ORANGE / TONIC WATER", desc: "Orange and tonic water, ice cold. Light and citrusy." },
      ],
    },
    {
      id: "on-the-side", index: "03", title: "On the side", note: "A little, and good", symbol: "/micrographic-symbols/sym-14.svg",
      items: [
        { id: "galleta", name: "House cookie", price: 45, coord: "BUTTER / CHOCOLATE", desc: "A big cookie for the afternoon coffee.", draft: true },
      ],
    },
  ],
};

export const longitudeOrder = {
  es: {
    eyebrow: "Menú Longitude / Solo frías",
    heading: "Arma tu pedido.",
    body: "Todo se prepara con cold brew o en frío, al llegar. Agrega lo que quieras y tu pase de abordar se arma solo.",
    add: "Agregar",
    remove: "Quitar uno",
    addOne: "Agregar uno",
    signature: "Firma de la casa",
    form: { name: "Nombre del pasajero", namePh: "¿A nombre de quién?", dest: "Destino", destPh: "Colonia, oficina o referencia", when: "Hora de abordar", asap: "Lo antes posible", schedule: "Programar",
      day: "Día", today: "Hoy", tomorrow: "Mañana", window: "Hora de llegada", windowNote: "Entregamos de lunes a sábado. Programa con al menos 1 hora de anticipación.",
      pickWindow: "Elige hora", pickDay: "Elige día", dayFirst: "Primero elige el día", pickWhen: "Por elegir", errDay: "Elige el día de entrega.", tel: "Teléfono (WhatsApp)", telPh: "999 123 4567", errTel: "Escribe un teléfono de 10 dígitos.",
      errTaken: "Esa hora se acaba de ocupar. Elige otra.", reserving: "Apartando tu horario…",
      phoneLimit: "Este teléfono ya tiene 2 pedidos programados. Escríbenos por WhatsApp para cambiarlos.", rate: "Demasiados intentos seguidos. Espera unos minutos.",
      reserveError: "No pudimos apartar tu horario. Revisa los datos e intenta de nuevo.", required: "Obligatorio", errName: "Escribe a nombre de quién va el pedido.", errDest: "Escribe el destino: colonia, oficina o referencia.", errWindow: "Elige una hora de llegada.", min: "Pedido mínimo: {min} bebidas · te faltan {n}", minOne: "Pedido mínimo: {min} bebidas · te falta 1", closed: "Ahora estamos fuera de horario (10:00–18:00). Programa tu entrega.", notes: "Notas para el barista", notesPh: "Leche de avena, menos hielo, sin azúcar…" },
    pass: {
      title: "Pase de abordar", from: "Origen", to: "Destino", passenger: "Pasajero", flight: "Vuelo", boarding: "Abordaje", gate: "Puerta", gateValue: "Tu puerta",
      seat: "Bebidas", empty: "Tu pedido aparece aquí. Agrega algo del menú.", total: "Total", priceNote: "Precio de barra · MXN", destUnknown: "Por definir", passengerUnknown: "Pasajero",
      send: "Enviar pedido por WhatsApp", soon: "Próximamente. Muy pronto podrás enviar tu pedido desde aquí.", sendHint: "Te confirmamos hora y, si aplica, el costo de traslado. En el chat comparte tu ubicación.", clear: "Vaciar",
    },
    bar: { items: "bebidas", one: "bebida", view: "Ver pase" },
    wa: { hi: "Hola, quiero pedir Longitude ✈️", flight: "Vuelo", passenger: "Pasajero", dest: "Destino", when: "Hora", order: "Pedido", total: "Total", notes: "Notas", location: "Te comparto mi ubicación en este chat." },
  },
  en: {
    eyebrow: "Longitude menu / Cold only",
    heading: "Build your order.",
    body: "Everything is made with cold brew or served cold, on arrival. Add what you want and your boarding pass builds itself.",
    add: "Add",
    remove: "Remove one",
    addOne: "Add one",
    signature: "House signature",
    form: { name: "Passenger name", namePh: "Who's it for?", dest: "Destination", destPh: "Neighborhood, office or landmark", when: "Boarding time", asap: "As soon as possible", schedule: "Schedule",
      day: "Day", today: "Today", tomorrow: "Tomorrow", window: "Arrival time", windowNote: "We deliver Monday to Saturday. Book at least 1 hour ahead.",
      pickWindow: "Pick a time", pickDay: "Pick a day", dayFirst: "Pick the day first", pickWhen: "To be chosen", errDay: "Pick the delivery day.", tel: "Phone (WhatsApp)", telPh: "999 123 4567", errTel: "Enter a 10-digit phone number.",
      errTaken: "That time was just taken. Pick another one.", reserving: "Holding your time…",
      phoneLimit: "This phone already has 2 scheduled orders. Message us on WhatsApp to change them.", rate: "Too many tries in a row. Wait a few minutes.",
      reserveError: "We couldn't hold your time. Check your details and try again.", required: "Required", errName: "Tell us who the order is for.", errDest: "Add the destination: neighborhood, office or landmark.", errWindow: "Pick an arrival time.", min: "Minimum order: {min} drinks · {n} to go", minOne: "Minimum order: {min} drinks · 1 to go", closed: "We're outside delivery hours right now (10:00–18:00). Schedule your order.", notes: "Notes for the barista", notesPh: "Oat milk, less ice, no sugar…" },
    pass: {
      title: "Boarding pass", from: "From", to: "To", passenger: "Passenger", flight: "Flight", boarding: "Boarding", gate: "Gate", gateValue: "Your door",
      seat: "Drinks", empty: "Your order shows up here. Add something from the menu.", total: "Total", priceNote: "Bar price · MXN", destUnknown: "TBD", passengerUnknown: "Passenger",
      send: "Send order on WhatsApp", soon: "Coming soon. You'll be able to send your order from here very soon.", sendHint: "We'll confirm the time and any travel fee. Share your location in the chat.", clear: "Clear",
    },
    bar: { items: "drinks", one: "drink", view: "View pass" },
    wa: { hi: "Hi, I'd like to order Longitude ✈️", flight: "Flight", passenger: "Passenger", dest: "Destination", when: "Time", order: "Order", total: "Total", notes: "Notes", location: "I'll share my location in this chat." },
  },
} as const;

/* Events coffee bar — /eventos. Quotes go through WhatsApp (same public number as the business JSON-LD). */
export const eventsSeo = {
  en: {
    title: "Coffee bar for events — Lattitude Coffee",
    description: "A specialty coffee bar for your event in Mérida: baristas, espresso, ceremonial matcha and our signature drinks, set up where you need it.",
  },
  es: {
    title: "Barra de café para eventos — Lattitude Coffee",
    description: "Barra de café de especialidad para tu evento en Mérida: baristas, espresso, matcha ceremonial y nuestras bebidas firma, montada donde la necesites.",
  },
} as const;

export const eventsHero = {
  en: {
    eyebrow: "COFFEE BAR / FOR EVENTS",
    heading: "Same coffee. New coordinates.",
    subhead: "We take the Lattitude bar to your event — baristas, espresso machine and the house menu, set up where your people are.",
    micro: ["POSITION / YOUR EVENT", "STATUS / BOOKING", "FORMAT / FULL BAR", "SERVICE / ON SITE"],
    ctaQuote: "Request a quote",
    ctaIncluded: "See what's included",
  },
  es: {
    eyebrow: "BARRA DE CAFÉ / PARA EVENTOS",
    heading: "El mismo café. Otras coordenadas.",
    subhead: "Llevamos la barra de Lattitude a tu evento — baristas, máquina de espresso y el menú de la casa, montados donde está tu gente.",
    micro: ["POSICIÓN / TU EVENTO", "ESTADO / AGENDANDO", "FORMATO / BARRA COMPLETA", "SERVICIO / EN SITIO"],
    ctaQuote: "Pedir cotización",
    ctaIncluded: "Ver qué incluye",
  },
} as const;

export const eventsIncluded = {
  en: {
    eyebrow: "WHAT'S INCLUDED",
    heading: "A full bar, not a coffee urn.",
    note: "Everything is made to order, in front of your guests. Same recipes, same house syrups, same standard as the shop.",
    rows: [
      { title: "Baristas from our team", tag: "Service / On site", icon: "crosshair" },
      { title: "Espresso, lattes and flat whites", tag: "Coffee / Made to order", icon: "crosshair" },
      { title: "Ceremonial matcha", tag: "Matcha / Hot or iced", icon: "star" },
      { title: "Signature drinks", tag: "Dirty horchata · Orange tonic", icon: "star" },
      { title: "Coffee-free options", tag: "Chocolate · Refreshers", icon: "crosshair" },
      { title: "Branded cups and setup", tag: "Setup / Pickup", icon: "arrow" },
    ],
  },
  es: {
    eyebrow: "QUÉ INCLUYE",
    heading: "Una barra completa, no una cafetera.",
    note: "Todo se prepara al momento, frente a tus invitados. Las mismas recetas, los mismos jarabes de la casa, el mismo estándar que en la tienda.",
    rows: [
      { title: "Baristas de nuestro equipo", tag: "Servicio / En sitio", icon: "crosshair" },
      { title: "Espresso, lattes y flat whites", tag: "Café / Al momento", icon: "crosshair" },
      { title: "Matcha ceremonial", tag: "Matcha / Caliente o frío", icon: "star" },
      { title: "Bebidas firma", tag: "Dirty horchata · Orange tonic", icon: "star" },
      { title: "Opciones sin café", tag: "Chocolate · Refreshers", icon: "crosshair" },
      { title: "Vasos con marca y montaje", tag: "Montaje / Retiro", icon: "arrow" },
    ],
  },
} as const;

export const eventsFormats = {
  en: {
    eyebrow: "FORMATS",
    heading: "Where it fits.",
    items: [
      { kind: "Corporate", name: "Offices and teams", body: "Meetings, offsites, launches and onboarding days. Good coffee so the day works a little better.", tags: ["MEETINGS", "LAUNCHES", "OFFSITES"] },
      { kind: "Social", name: "Celebrations", body: "Weddings, birthdays, baby showers and brunches. The coffee bar everyone ends up around.", tags: ["WEDDINGS", "BIRTHDAYS", "BRUNCH"] },
      { kind: "Brands", name: "Activations", body: "Pop-ups, expos and store openings. A bar that brings people in and keeps them there a while.", tags: ["POP-UPS", "EXPOS", "OPENINGS"] },
      { kind: "Communities", name: "Classes and meetups", body: "Studios, clubs and workshops. After the class, before the conversation.", tags: ["STUDIOS", "CLUBS", "WORKSHOPS"] },
    ],
  },
  es: {
    eyebrow: "FORMATOS",
    heading: "Dónde encaja.",
    items: [
      { kind: "Corporativo", name: "Oficinas y equipos", body: "Juntas, offsites, lanzamientos y días de integración. Buen café para que el día funcione un poco mejor.", tags: ["JUNTAS", "LANZAMIENTOS", "OFFSITES"] },
      { kind: "Social", name: "Celebraciones", body: "Bodas, cumpleaños, baby showers y brunches. La barra donde todos terminan reunidos.", tags: ["BODAS", "CUMPLEAÑOS", "BRUNCH"] },
      { kind: "Marcas", name: "Activaciones", body: "Pop-ups, expos y aperturas. Una barra que atrae gente y la hace quedarse un rato.", tags: ["POP-UPS", "EXPOS", "APERTURAS"] },
      { kind: "Comunidades", name: "Clases y reuniones", body: "Estudios, clubes y talleres. Después de la clase, antes de la conversación.", tags: ["ESTUDIOS", "CLUBES", "TALLERES"] },
    ],
  },
} as const;

export const eventsSteps = {
  en: {
    eyebrow: "ROUTE / HOW IT WORKS",
    heading: "Four steps. No surprises.",
    pill: "EVENT / CONFIRMED",
    alt: "A Lattitude Coffee barista preparing a drink at the bar",
    steps: [
      { n: "01", title: "Write to us", body: "Date, place, number of guests and type of event." },
      { n: "02", title: "We build the menu", body: "We pick the drinks with you and send a quote." },
      { n: "03", title: "You confirm", body: "A deposit holds the date." },
      { n: "04", title: "We set up and serve", body: "We arrive early, serve, and leave the space as we found it." },
    ],
  },
  es: {
    eyebrow: "RUTA / CÓMO FUNCIONA",
    heading: "Cuatro pasos. Sin sorpresas.",
    pill: "EVENTO / CONFIRMADO",
    alt: "Barista de Lattitude Coffee preparando una bebida en la barra",
    steps: [
      { n: "01", title: "Escríbenos", body: "Fecha, lugar, número de invitados y tipo de evento." },
      { n: "02", title: "Armamos el menú", body: "Elegimos contigo las bebidas y te mandamos la cotización." },
      { n: "03", title: "Confirmas", body: "Un anticipo aparta la fecha." },
      { n: "04", title: "Montamos y servimos", body: "Llegamos antes, servimos y dejamos el espacio como lo encontramos." },
    ],
  },
} as const;

export const eventsFaq = {
  en: {
    eyebrow: "FREQUENT QUESTIONS",
    heading: "Before you write.",
    items: [
      { q: "How far in advance should I book?", a: "The earlier the better, especially for weekends. Write to us with your date and we'll tell you right away if it's available." },
      { q: "How many guests can you serve?", a: "From small meetings to large events. We size the bar and the team to the number of guests." },
      { q: "What do you need at the venue?", a: "A table or space for the bar and a nearby power outlet. If the venue doesn't have one, tell us and we'll find a solution." },
      { q: "Do you go outside Mérida?", a: "We work mainly in Mérida and the surrounding area. For other locations, write to us and we'll quote travel." },
      { q: "Can we customize the menu?", a: "Yes. We choose the drinks with you, and for brands we can create a drink for the event." },
    ],
  },
  es: {
    eyebrow: "PREGUNTAS FRECUENTES",
    heading: "Antes de escribir.",
    items: [
      { q: "¿Con cuánta anticipación reservo?", a: "Entre antes, mejor, sobre todo en fines de semana. Escríbenos con tu fecha y te confirmamos disponibilidad en el momento." },
      { q: "¿Para cuántas personas sirven?", a: "Desde juntas pequeñas hasta eventos grandes. Ajustamos la barra y el equipo al número de invitados." },
      { q: "¿Qué necesitan en el lugar?", a: "Una mesa o espacio para la barra y un contacto eléctrico cerca. Si el lugar no tiene, avísanos y buscamos solución." },
      { q: "¿Van fuera de Mérida?", a: "Trabajamos principalmente en Mérida y alrededores. Para otros lugares, escríbenos y cotizamos el traslado." },
      { q: "¿Se puede personalizar el menú?", a: "Sí. Elegimos contigo las bebidas y, para marcas, podemos crear una bebida para el evento." },
    ],
  },
} as const;

export const eventsClosing = {
  en: {
    heading: "Tell us where. We'll bring the coffee.",
    supporting: "Send us the date, place and number of guests. We'll reply with availability and a quote.",
    ctaQuote: "Quote on WhatsApp",
    ctaInstagram: "See us on Instagram",
    whatsappText: "Hi, I'd like a quote for a Lattitude coffee bar at my event.\nDate:\nPlace:\nGuests:\nType of event:",
  },
  es: {
    heading: "Dinos dónde. Nosotros llevamos el café.",
    supporting: "Mándanos la fecha, el lugar y el número de invitados. Te respondemos con disponibilidad y cotización.",
    ctaQuote: "Cotizar por WhatsApp",
    ctaInstagram: "Vernos en Instagram",
    whatsappText: "Hola, quiero cotizar la barra de café de Lattitude para mi evento.\nFecha:\nLugar:\nInvitados:\nTipo de evento:",
  },
} as const;
