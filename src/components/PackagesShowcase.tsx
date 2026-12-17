import { motion } from 'framer-motion';
import { Check, Gift } from 'lucide-react';

type Pkg = {
  n: number;
  name: string;
  tag: string;
  tagline: string;
  includes: string[];
  regular: string;
  special: string;
  save: string;
};

const PACKAGES: Pkg[] = [
  {
    n: 1,
    name: 'Mini Glam',
    tag: 'Para consentirte',
    tagline: 'Un toque especial para consentirte.',
    includes: [
      'Laminado de cejas',
      'Lash lifting',
      'Gel en pies',
      'Base rubber + gel en manos',
      'Diseño sencillo en 2 tonos de gel',
    ],
    regular: '$1,000',
    special: '$950',
    save: '$50',
  },
  {
    n: 2,
    name: 'Quinceañeras Glam',
    tag: 'XV Años',
    tagline: 'Todo lo que necesitas para lucir espectacular en tu día especial.',
    includes: [
      'Extensiones de pestañas con fibras tecnológicas en volumen híbrido',
      'Laminado de cejas',
      'Gel en pies (2 tonos)',
      'Uñas en polygel (máximo largo #4)',
      'Diseño sencillo, sin aplicaciones 3D ni relieves',
    ],
    regular: '$1,500',
    special: '$1,400',
    save: '$100',
  },
  {
    n: 3,
    name: 'Quinceañeras Full Glam',
    tag: 'XV Años',
    tagline: 'Una experiencia completa para brillar en tus XV años.',
    includes: [
      'Extensiones de pestañas con fibras tecnológicas en volumen 3D',
      'Laminado de cejas',
      'Gel en pies + spa',
      'Uñas en polygel o acrílico (máximo largo #6)',
      'Diseño elaborado con aplicaciones 3D o relieves',
    ],
    regular: '$2,170',
    special: '$2,050',
    save: '$120',
  },
  {
    n: 4,
    name: 'Novias Glam',
    tag: 'Novias',
    tagline: 'Un look delicado y elegante para acompañarte en un día inolvidable.',
    includes: [
      'Extensiones de pestañas con fibras tecnológicas en volumen híbrido',
      'Laminado de cejas',
      'Gel en pies (2 tonos)',
      'Uñas en polygel (máximo largo #3)',
      'Diseño sencillo, sin aplicaciones 3D ni relieves',
    ],
    regular: '$1,450',
    special: '$1,375',
    save: '$75',
  },
  {
    n: 5,
    name: 'Novias Medium Glam',
    tag: 'Novias',
    tagline: 'Un poquito más de glamour para una ocasión extraordinaria.',
    includes: [
      'Extensiones de pestañas con abanicos artesanales 5D en volumen híbrido',
      'Laminado de cejas',
      'Gel en pies (2 tonos) + spa',
      'Uñas en polygel (máximo largo #4)',
      'Diseño con aplicaciones 3D o relieves',
    ],
    regular: '$2,070',
    special: '$1,950',
    save: '$120',
  },
  {
    n: 6,
    name: 'Novias Full Glam',
    tag: 'Novias',
    tagline: 'La experiencia más completa para lucir espectacular en tu gran día.',
    includes: [
      'Extensiones de pestañas con abanicos artesanales en volumen 3D',
      'Laminado de cejas',
      'Gel en pies (2 tonos) + spa',
      'Uñas en polygel o acrílico (máximo largo #6)',
      'Diseño elaborado con aplicaciones 3D o relieves',
    ],
    regular: '$2,320',
    special: '$2,200',
    save: '$120',
  },
];

const CONDITIONS = [
  'Los cambios de técnica se cobran por diferencia de precio.',
  'Los cambios de largo se cobran según la diferencia de la lista de uñas.',
  'Los cambios de diseño se cotizan según su complejidad.',
  'Si se modifican varios servicios, los cargos adicionales se suman.',
  'Los diseños extraordinarios se cotizan previamente.',
  'No se permiten niños durante la cita.',
  'Tu cita incluye coffee break + snack.',
  'Se aparta con el 75% del precio total del paquete.',
  'Tolerancia de 15 minutos; se reagenda solo con anticipación mínima de 8 horas.',
];

export function PackagesShowcase({ onBook }: { onBook: (name: string) => void }) {
  return (
    <div className="mt-20">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-[#FDE4EA] px-4 py-1.5 text-xs font-semibold tracking-[0.24em] text-[#B06776] uppercase">
          <Gift className="h-3.5 w-3.5 text-[#D4AF6A]" />
          Belleza completa en un solo lugar
        </span>
        <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#3E1824] sm:text-5xl">
          Nuestros{' '}
          <span className="font-[family-name:var(--font-script)] font-normal text-[#B06776]">paquetes</span>
        </h3>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#6B3A48] sm:text-base">
          Uñas, pestañas y cejas en una sola cita, con precio especial frente a pagarlos por separado.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PACKAGES.map((p, i) => (
          <motion.article
            key={p.n}
            initial={{ opacity: 0, y: 40, rotate: i % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 120, damping: 15, delay: (i % 3) * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass-coquette flex flex-col rounded-[2rem] p-7"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D4AF6A] uppercase">
                Paquete {p.n} · {p.tag}
              </span>
              <span className="rounded-full bg-[#B06776] px-3 py-1 text-[11px] font-semibold whitespace-nowrap text-white">
                Ahorras {p.save}
              </span>
            </div>
            <h4 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#3E1824]">
              {p.name}
            </h4>
            <p className="mt-1.5 text-sm text-[#6B3A48]">{p.tagline}</p>

            <ul className="mt-5 flex-1 space-y-2">
              {p.includes.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-snug text-[#3E1824]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B06776]" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-end justify-center gap-3">
              <span className="pb-1.5 text-sm text-[#7D4B59] line-through">{p.regular}</span>
              <span className="font-[family-name:var(--font-display)] text-5xl font-bold text-[#B06776]">
                {p.special}
              </span>
              <span className="pb-1.5 text-xs font-semibold text-[#7D4B59]">MXN</span>
            </div>
            <p className="mt-1 text-center text-[11px] tracking-[0.18em] text-[#7D4B59] uppercase">Precio especial</p>

            <button
              type="button"
              onClick={() => onBook(`Paquete ${p.n}. ${p.name} (${p.special})`)}
              className="mt-5 w-full rounded-full bg-[#B06776] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#3E1824]"
            >
              Apartar este paquete ♡
            </button>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-10 max-w-4xl rounded-[2rem] border border-dashed border-[#E898AA]/60 bg-white/60 p-6 sm:p-8"
      >
        <h4 className="text-center text-xs font-semibold tracking-[0.24em] text-[#B06776] uppercase">
          Políticas y condiciones de los paquetes
        </h4>
        <ul className="mt-4 grid gap-x-8 gap-y-1.5 text-xs leading-relaxed text-[#6B3A48] sm:grid-cols-2 sm:text-sm">
          {CONDITIONS.map((c) => (
            <li key={c}>• {c}</li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
