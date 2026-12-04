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
  duration: string;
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
  // Reemplaza con el número real de WhatsApp (52 + 10 dígitos de Cuernavaca, ej. 527771234567)
  whatsappNumber: '527770000000',
  whatsappDisplay: '+52 777 000 0000 (Personalizable)',
  instagramHandle: '@minjinglamstudio',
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
    flyerImage: '/assets/brand/promo-gel-rubber.jpeg',
    editorialImage: '/assets/generated/nails-rubber-minimal.jpg',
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
    flyerImage: '/assets/brand/promo-gel-manos-pies.jpeg',
    editorialImage: '/assets/generated/nails-glazed-coquette.jpg',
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
    flyerImage: '/assets/brand/flyer-diciembre.jpeg',
    editorialImage: '/assets/generated/lashes-wispy-glam.jpg',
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
    name: 'Extensiones Clásicas 1×1',
    price: 'Cotizar',
    duration: '90 min',
    description:
      'Efecto rímel limpio y natural para despertar arreglada todos los días sin esfuerzo.',
    includes: ['Aplicación pelo a pelo', 'Curvatura C o D', 'Acabado clean girl'],
  },
  {
    id: 'pestanas-hibridas',
    category: 'pestanas',
    name: 'Set Híbrido Glam',
    price: 'Cotizar',
    duration: '105 min',
    description:
      'Balance perfecto entre densidad suave y textura aireada para brillar en posadas y eventos.',
    popular: true,
    includes: ['Mezcla clásica + abanicos suaves', 'Mapeo cat-eye o doll-eye', 'Larga retención'],
  },
  {
    id: 'lash-lifting',
    category: 'pestanas',
    name: 'Lash Lifting + Nutrición',
    price: 'Cotizar',
    duration: '55 min',
    description:
      'Rizado natural de tu propia pestaña con tratamiento de queratina para una curvatura de hasta 6 semanas.',
    includes: ['Levantamiento desde raíz', 'Tinte negro intenso opcional', 'Hidratación con queratina'],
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

export const OFFICIAL_BRAND_GALLERY = [
  {
    id: 'flyer-diciembre',
    title: 'Agenda Abierta Diciembre',
    category: 'Temporada',
    src: '/assets/brand/flyer-diciembre.jpeg',
  },
  {
    id: 'promo-inauguracion',
    title: 'Promociones x Inauguración',
    category: 'Lanzamiento',
    src: '/assets/brand/promo-inauguracion.jpeg',
  },
  {
    id: 'promo-gel-rubber',
    title: 'Gel + Rubber $150',
    category: 'Uñas',
    src: '/assets/brand/promo-gel-rubber.jpeg',
  },
  {
    id: 'promo-gel-manos-pies',
    title: 'Gel Manos + Pies $200',
    category: 'Combo',
    src: '/assets/brand/promo-gel-manos-pies.jpeg',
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
