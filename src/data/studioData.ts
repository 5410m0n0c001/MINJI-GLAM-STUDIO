export interface PromoItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  price: string;
  details: string;
  highlightColor: 'ribbon' | 'mauve' | 'champagne';
  flyerImage: string;
  editorialImage: string;
  tag: string;
}

export interface ServiceItem {
  id: string;
  category: 'unas' | 'pestanas';
  name: string;
  price: string;
  duration?: string;
  description: string;
  popular?: boolean;
  isPromo?: boolean;
  includes: string[];
}

export interface FinishPreset3D {
  id: string;
  name: string;
  subtitle: string;
  tag: string;
  baseHex: string;
  emissiveHex: string;
  accentHex: string;
  roughness: number;
  metalness: number;
  clearcoat: number;
  iridescence: number;
  description: string;
}

export const STUDIO_INFO = {
  brandName: 'MINJIN',
  subtitle: 'GLAM STUDIO',
  fullName: 'MINJIN GLAM STUDIO',
  slogan: 'Brilla suave. Brilla MINJIN.',
  tagline: 'Tu ritual glam en uñas y pestañas en Cuernavaca.',
  // Número oficial de WhatsApp de MINJIN GLAM STUDIO (Cuernavaca, Morelos)
  whatsappNumber: '527774995211',
  whatsappDisplay: '+52 777 499 5211',
  instagramHandle: '@glaminjin',
  instagramUrl: 'https://www.instagram.com/glaminjin/',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61597013198466',
  email: 'glaminjin@gmail.com',
  siteUrl: 'https://5410m0n0c001.github.io/MINJI-GLAM-STUDIO/',
  tiktokHandle: '@minjinglamstudio',
  mapsUrl: 'https://maps.app.goo.gl/8c5GhAJMgt3EdBp6A',
  coordinates: {
    lat: 18.9364283,
    lng: -99.240128,
  },
  addressLine: 'Av. José María Morelos y Pavón, Col. Carolina / Tlaltenango',
  cityLine: 'Cuernavaca, Morelos, C.P. 62190',
  hours: [
    { days: 'Lunes a Viernes', time: '10:00 AM – 7:30 PM' },
    { days: 'Sábados', time: '10:00 AM – 6:30 PM' },
    { days: 'Domingos', time: 'Previa cita especial (Diciembre)' },
  ],
};

export const PROMO_ITEMS: PromoItem[] = [
  {
    id: 'promo-gel-rubber',
    badge: 'Promo Inauguración #1',
    title: 'Gel + Rubber',
    subtitle: 'Nivelación y fuerza en uña natural',
    price: '$150',
    details: 'Incluye 2 tonos de gel sin diseño',
    highlightColor: 'ribbon',
    flyerImage: 'assets/brand/promo-gel-rubber.jpeg',
    editorialImage: 'assets/generated/nails-rubber-minimal.jpg',
    tag: 'Favorito Gen Z',
  },
  {
    id: 'promo-gel-manos-pies',
    badge: 'Promo Inauguración #2',
    title: 'Gel Manos + Pies',
    subtitle: 'Sobre uña natural · Acabado espejo',
    price: '$200',
    details: 'Incluye 2 tonos de gel únicamente',
    highlightColor: 'mauve',
    flyerImage: 'assets/brand/promo-gel-manos-pies.jpeg',
    editorialImage: 'assets/generated/nails-glazed-coquette.jpg',
    tag: 'Combo Completo',
  },
  {
    id: 'promo-diciembre',
    badge: 'Temporada Festiva',
    title: 'Agenda Diciembre',
    subtitle: 'Uñas & Pestañas para posadas y fiestas',
    price: 'Abierta',
    details: '¡Asegura tu cita y comienza el mes luciendo increíble! ♡',
    highlightColor: 'champagne',
    flyerImage: 'assets/brand/flyer-diciembre.jpeg',
    editorialImage: 'assets/generated/lashes-wispy-glam.jpg',
    tag: 'Cupo Limitado',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'gel-rubber',
    category: 'unas',
    name: 'Gel + Rubber Base',
    price: '$150 MXN',
    duration: '60 min',
    description:
      'Refuerzo inteligente que protege y nivela tu uña natural con brillo espejo de larga duración.',
    popular: true,
    isPromo: true,
    includes: ['Preparación de cutícula limpia', 'Base Rubber niveladora', '2 tonos de gel sin diseño'],
  },
  {
    id: 'gel-manos-pies',
    category: 'unas',
    name: 'Combo Gel Manos + Pies',
    price: '$200 MXN',
    duration: '75 min',
    description:
      'Manos y pies impecables sobre uña natural, perfecto para eventos, viajes y temporada decembrina.',
    popular: true,
    isPromo: true,
    includes: ['Esmaltado en gel manos + pies', 'Sobre uña natural', '2 tonos de gel únicamente'],
  },
  {
    id: 'gel-una-natural',
    category: 'unas',
    name: 'Gel en Uña Natural (manos o pies)',
    price: '$120 MXN',
    description: 'Esmaltado en gel sobre tu uña natural, brillo espejo y larga duración.',
    includes: ['Manos o pies', '2 tonos de gel', 'Sin decoración'],
  },
  {
    id: 'nivelacion',
    category: 'unas',
    name: 'Nivelación (Rubber o Gel de Construcción)',
    price: '$200 MXN',
    description: 'Refuerzo y nivelación de tu uña natural para un acabado uniforme y resistente.',
    includes: ['Rubber o gel de construcción', '2 tonos de gel', 'Sin decoración'],
  },
  {
    id: 'acrilico-polygel',
    category: 'unas',
    name: 'Uñas Acrílicas o Polygel',
    price: 'Desde $300 MXN',
    description:
      'Precio según largo: #1 $300 · #2 $350 · #3 $400 · #4 $450 · #5 $500 · #6 $600 · #7 $700 · #8 $800 · #9 $900 · #10 $1,000.',
    includes: ['Largo #1 al #10', '2 tonos de gel, sin diseño', 'Diseño se cotiza por DM o WhatsApp'],
  },
  {
    id: 'retiros-unas',
    category: 'unas',
    name: 'Retiros',
    price: 'Desde $70 MXN',
    description:
      'Retiro obligatorio si traes producto en las uñas de otro salón.',
    includes: ['Retiro de gel $70', 'Retiro de rubber $100', 'Retiro de acrílico o polygel $150'],
  },
  {
    id: 'soft-gel-coquette',
    category: 'unas',
    name: 'Soft Gel / Extensión Coquette',
    price: 'Cotizar',
    duration: '90 min',
    description:
      'Extensiones ultraligeras en punta almendra, coffin o cuadrada con acabado glazed pearl o milky pink.',
    includes: ['Extensión ligera flexible', 'Forma personalizada', 'Top coat brillo cristal'],
  },
  {
    id: 'nail-art-glam',
    category: 'unas',
    name: 'Add-ons Nail Art & Perlas 3D',
    price: 'Desde $25',
    duration: '+20 min',
    description:
      'Eleva tu set con efecto espejo glazed donut, moñitos coquette 3D, perlas o francés delicado.',
    includes: ['Perlas y cristales', 'Efecto aurora / chrome', 'Diseño coquette personalizado'],
  },
  {
    id: 'pestanas-wispy',
    category: 'pestanas',
    name: 'Pestañas Efecto Wispy / Anime',
    price: 'Cotizar',
    duration: '100 min',
    description:
      'Nuestro estilo estrella inspiración K-Beauty: picos delicados y ligeros que abren e iluminan tu mirada.',
    popular: true,
    includes: ['Diseño según forma de ojo', 'Fibras ultraligeras mate', 'Cepillo y guía de cuidados'],
  },
  {
    id: 'pestanas-clasicas',
    category: 'pestanas',
    name: 'Pestañas Clásicas 1×1',
    price: '$400 MXN',
    duration: '90 min',
    description:
      'Efecto rímel limpio y natural para despertar arreglada todos los días sin esfuerzo.',
    includes: ['Aplicación pelo a pelo', 'Curvatura C o D', 'Acabado clean girl'],
  },
  {
    id: 'pestanas-hibridas',
    category: 'pestanas',
    name: 'Volumen Híbrido con Fibras Tecnológicas',
    price: '$500 MXN',
    duration: '105 min',
    description:
      'Balance perfecto entre densidad suave y textura aireada para brillar en posadas y eventos.',
    popular: true,
    includes: ['Clásicas + fibras tecnológicas', 'Mapeo cat-eye o doll-eye', 'Larga retención'],
  },
  {
    id: 'volumen-tecnologico',
    category: 'pestanas',
    name: 'Volumen Tecnológico 2D / 3D',
    price: 'Desde $600 MXN',
    description: 'Mayor densidad con fibras tecnológicas para una mirada intensa y definida.',
    includes: ['2D $600', '3D $700'],
  },
  {
    id: 'volumen-hibrido-abanicos',
    category: 'pestanas',
    name: 'Volumen Híbrido con Abanicos',
    price: '$750 MXN',
    description: 'Mezcla de clásicas y abanicos para un look glam con textura y volumen.',
    includes: ['Clásicas + abanicos', 'Mapeo según forma de ojo'],
  },
  {
    id: 'volumen-abanicos-5d',
    category: 'pestanas',
    name: 'Volumen con Abanicos (5D)',
    price: '$900 MXN',
    description: 'Nuestro volumen más intenso: abanicos 5D para máxima densidad y dramatismo.',
    includes: ['Abanicos 5D', 'Máxima densidad'],
  },
  {
    id: 'retiro-pestanas',
    category: 'pestanas',
    name: 'Retiro de Pestañas',
    price: '$70 MXN',
    description: 'Obligatorio si traes extensiones de otro estudio. Análisis de ojos de cortesía ♡',
    includes: ['Retiro seguro', 'Análisis de ojos (cortesía)'],
  },
  {
    id: 'lash-lifting',
    category: 'pestanas',
    name: 'Lash Lifting + Nutrición',
    price: '$300 MXN',
    duration: '55 min',
    description:
      'Rizado natural de tu propia pestaña con tratamiento de queratina para una curvatura de hasta 6 semanas.',
    includes: ['Levantamiento desde raíz', 'Tinte negro intenso opcional', 'Hidratación con queratina'],
  },
  {
    id: 'laminado-cejas',
    category: 'pestanas',
    name: 'Laminado de Cejas',
    price: '$300 MXN',
    description: 'Cejas peinadas, ordenadas y con efecto más poblado que enmarcan tu mirada sin maquillaje diario.',
    includes: ['Peinado y fijación del vello', 'Efecto más poblado y definido'],
  },
];

export const FINISH_PRESETS_3D: FinishPreset3D[] = [
  {
    id: 'glazed-pearl',
    name: 'Glazed Coquette Pearl',
    subtitle: 'Efecto perla iridiscente',
    tag: 'Más Pedido',
    baseHex: '#FAD0DC',
    emissiveHex: '#6E2B42',
    accentHex: '#FFF1F6',
    roughness: 0.08,
    metalness: 0.18,
    clearcoat: 1.0,
    iridescence: 1.0,
    description: 'Destello nacarado tipo espejo que cambia sutilmente de rosa pastel a perla champagne con cada movimiento.',
  },
  {
    id: 'ballet-rubber',
    name: 'Ballet Rubber Milky',
    subtitle: 'Rosa porcelana translúcido',
    tag: 'Promo $150',
    baseHex: '#F4A9BD',
    emissiveHex: '#522030',
    accentHex: '#FDE4EA',
    roughness: 0.12,
    metalness: 0.05,
    clearcoat: 1.0,
    iridescence: 0.45,
    description: 'El clásico limpio y elegante sobre uña natural: aspecto saludable, jugoso y nivelación impecable.',
  },
  {
    id: 'mauve-velvet',
    name: 'Mauve Berry Velvet',
    subtitle: 'Malva rosado profundo',
    tag: 'Tendencia Otoño–Invierno',
    baseHex: '#B06776',
    emissiveHex: '#3D1421',
    accentHex: '#E898AA',
    roughness: 0.18,
    metalness: 0.35,
    clearcoat: 0.95,
    iridescence: 0.65,
    description: 'Sofisticación en tono baya rosada con profundidad aterciopelada inspirada en la paleta firma de MINJIN.',
  },
  {
    id: 'champagne-disco',
    name: 'Champagne Disco Star',
    subtitle: 'Oro champagne metálico',
    tag: 'Especial Diciembre',
    baseHex: '#E2BE78',
    emissiveHex: '#4F3412',
    accentHex: '#F9B8CE',
    roughness: 0.14,
    metalness: 0.88,
    clearcoat: 1.0,
    iridescence: 0.85,
    description: 'Brillo festivo inspirado en nuestra estrella disco de inauguración: puro glamour para posadas y Año Nuevo.',
  },
];

export interface LookbookItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'unas' | 'pestanas' | 'backstage';
  tag: string;
  src: string;
  glowShadow: string;
  badgeColor: string;
  objectPosition?: string;
  featured?: boolean;
  /** Imagen de fantasía/promocional: se muestra como decorativa, no como estilo agendable. */
  decorative?: boolean;
}

export const EDITORIAL_LOOKBOOK: LookbookItem[] = [
  {
    id: 'nails-2027-rose',
    title: 'Champagne Rose 2027',
    subtitle: 'Glitter rosa malva, copas de brindis y fuegos artificiales en oro',
    category: 'unas',
    tag: 'Especial Año Nuevo 2027',
    src: 'assets/editorial/nails-2027-rose-gold.jpg',
    glowShadow: 'hover:shadow-[0_28px_70px_-15px_rgba(212,175,106,0.65)]',
    badgeColor: 'bg-[#F9B8CE]/90 text-[#3E1824]',
    featured: true,
  },
  {
    id: 'lashes-bw-pink',
    title: 'Cada ojo es único',
    subtitle: 'Antes de tu set analizamos la forma de tus ojos para diseñar la mirada que mejor te va',
    category: 'pestanas',
    tag: 'El Arte de la Mirada',
    src: 'assets/editorial/lashes-bw-pink.jpg',
    glowShadow: 'hover:shadow-[0_28px_70px_-15px_rgba(244,114,182,0.72)]',
    badgeColor: 'bg-[#EC4899]/90 text-white',
    objectPosition: 'object-top',
    featured: true,
    decorative: true,
  },
  {
    id: 'nails-burgundy-gold',
    title: 'Velvet Crimson & Gold',
    subtitle: 'Uñas stiletto vino mate con relieves en oro líquido y corazón 3D',
    category: 'unas',
    tag: 'Lujo Posadas',
    src: 'assets/editorial/nails-burgundy-gold.jpg',
    glowShadow: 'hover:shadow-[0_28px_70px_-15px_rgba(185,28,28,0.58)]',
    badgeColor: 'bg-[#7F1D1D]/90 text-[#FDE68A]',
  },
  {
    id: 'lashes-crystals',
    title: 'Crystal Wispy Glam',
    subtitle: 'Extensión wispy con abanicos ligeros y brillo holográfico',
    category: 'pestanas',
    tag: 'Efecto Wispy',
    src: 'assets/editorial/lashes-crystals-wispy.jpg',
    glowShadow: 'hover:shadow-[0_28px_70px_-15px_rgba(232,152,170,0.72)]',
    badgeColor: 'bg-white/90 text-[#4A1F2B]',
  },
  {
    id: 'nails-2027-black',
    title: 'Midnight Gold 2027',
    subtitle: 'Negro espejo con destellos dorados para recibir el 2027',
    category: 'unas',
    tag: 'Edición 2027',
    src: 'assets/editorial/nails-2027-black-gold.jpg',
    glowShadow: 'hover:shadow-[0_28px_70px_-15px_rgba(212,175,106,0.72)]',
    badgeColor: 'bg-[#1C1917]/90 text-[#F3D39C]',
  },
  {
    id: 'lashes-neon',
    title: 'Tu mirada, diseñada a medida',
    subtitle: 'Clásicas · Híbridas · Volumen · Wispy',
    category: 'pestanas',
    tag: 'Lash Expertise',
    src: 'assets/editorial/lashes-neon-pink.jpg',
    glowShadow: 'hover:shadow-[0_28px_70px_-15px_rgba(217,70,239,0.7)]',
    badgeColor: 'bg-[#C026D3]/90 text-white',
    decorative: true,
  },
  {
    id: 'lashes-gold-glitter',
    title: 'Golden Cat-Eye',
    subtitle: 'Mirada felina densa con destellos champagne para eventos',
    category: 'pestanas',
    tag: 'Fiestas Diciembre',
    src: 'assets/editorial/lashes-gold-glitter.jpg',
    glowShadow: 'hover:shadow-[0_28px_70px_-15px_rgba(217,119,6,0.58)]',
    badgeColor: 'bg-[#D4AF6A]/95 text-[#260E16]',
  },
  {
    id: 'lash-lifting',
    title: 'Lash Lifting',
    subtitle: 'Tu pestaña natural levantada desde la raíz, sin extensiones · $300',
    category: 'pestanas',
    tag: 'Nuevo servicio',
    src: 'assets/editorial/lash-lifting.webp',
    glowShadow: 'hover:shadow-[0_28px_70px_-15px_rgba(232,152,170,0.65)]',
    badgeColor: 'bg-[#F9B8CE]/90 text-[#3E1824]',
  },
  {
    id: 'nails-black-leopard',
    title: 'Noir Leopard Trend',
    subtitle: 'Negro brillante combinado con animal print aesthetic',
    category: 'unas',
    tag: 'Tendencia Viral',
    src: 'assets/editorial/nails-black-leopard.jpg',
    glowShadow: 'hover:shadow-[0_28px_70px_-15px_rgba(62,24,36,0.6)]',
    badgeColor: 'bg-[#3E1824]/90 text-[#FDE4EA]',
  },
  {
    id: 'backstage-tools',
    title: 'Precisión & Higiene',
    subtitle: 'Pinzas esterilizadas y herramientas impecables en cada servicio',
    category: 'backstage',
    tag: 'Estándar Boutique',
    src: 'assets/editorial/tools-magenta-glass.jpg',
    glowShadow: 'hover:shadow-[0_28px_70px_-15px_rgba(236,72,153,0.68)]',
    badgeColor: 'bg-[#DB2777]/90 text-white',
  },
  {
    id: 'backstage-precision',
    title: 'Aislamiento Pelo a Pelo',
    subtitle: 'Cuidado milimétrico de tu pestaña natural en cada aplicación',
    category: 'backstage',
    tag: 'Técnica Pro',
    src: 'assets/editorial/lashes-precision-bw.png',
    glowShadow: 'hover:shadow-[0_28px_70px_-15px_rgba(176,103,118,0.55)]',
    badgeColor: 'bg-white/90 text-[#3E1824]',
  },
];

export const OFFICIAL_BRAND_GALLERY = [
  {
    id: 'flyer-diciembre',
    title: 'Agenda Abierta Diciembre',
    category: 'Temporada',
    src: 'assets/brand/flyer-diciembre.jpeg',
  },
  {
    id: 'promo-inauguracion',
    title: 'Promociones x Inauguración',
    category: 'Lanzamiento',
    src: 'assets/brand/promo-inauguracion.jpeg',
  },
  {
    id: 'promo-gel-rubber',
    title: 'Gel + Rubber $150',
    category: 'Uñas',
    src: 'assets/brand/promo-gel-rubber.jpeg',
  },
  {
    id: 'promo-gel-manos-pies',
    title: 'Gel Manos + Pies $200',
    category: 'Combo',
    src: 'assets/brand/promo-gel-manos-pies.jpeg',
  },
  {
    id: 'precios-unas',
    title: 'Lista de Precios · Uñas',
    category: 'Precios',
    src: 'assets/brand/precios-unas.jpg',
  },
  {
    id: 'precios-pestanas',
    title: 'Lista de Precios · Pestañas',
    category: 'Precios',
    src: 'assets/brand/precios-pestanas.jpg',
  },
  {
    id: 'politicas-estudio',
    title: 'Nuestras Políticas',
    category: 'Políticas',
    src: 'assets/brand/politicas-estudio.jpg',
  },
];

export const FAQ_ITEMS = [
  {
    q: '¿Qué incluye exactamente la promoción de Gel + Rubber por $150?',
    a: 'Incluye preparación cuidadosa de tu uña natural, aplicación de base Rubber niveladora para mayor resistencia y esmaltado en gel con hasta 2 tonos lisos a elegir (sin diseño adicional). Si deseas perlas, moños o nail art, puedes agregarlos como extra.',
  },
  {
    q: '¿La promoción de Gel manos + pies ($200) requiere uñas largas?',
    a: 'No, se realiza sobre tu uña natural (corta o mediana) e incluye 2 tonos de gel únicamente. Es ideal para lucir impecable y combinada todo el mes.',
  },
  {
    q: '¿Cómo aseguro mi lugar en la Agenda de Diciembre?',
    a: 'Solo elige tu servicio aquí en la web y toca "Agendar por WhatsApp". Te confirmamos horario disponible en minutos. En diciembre recomendamos apartar con 3 a 5 días de anticipación por alta demanda de posadas y fiestas.',
  },
  {
    q: '¿Dónde está ubicado MINJIN GLAM STUDIO?',
    a: 'Nos encontramos en Cuernavaca, Morelos, sobre Av. José María Morelos y Pavón (zona Carolina / Tlaltenango). Puedes abrir nuestra ubicación exacta con un toque en el botón de Google Maps.',
  },
];

export function buildWhatsAppBookingUrl(params: {
  name?: string;
  service: string;
  datePreference?: string;
  timePreference?: string;
  notes?: string;
}): string {
  const lines = [
    '¡Hola MINJIN GLAM STUDIO! 🎀✨',
    'Me gustaría agendar una cita:',
    params.name ? `• Nombre: ${params.name}` : null,
    `• Servicio: ${params.service}`,
    params.datePreference ? `• Día ideal: ${params.datePreference}` : null,
    params.timePreference ? `• Horario preferido: ${params.timePreference}` : null,
    params.notes ? `• Detalles: ${params.notes}` : null,
    '¡Gracias! ♡',
  ].filter(Boolean);

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${text}`;
}
