import { motion } from 'framer-motion';
import { Heart, Users } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

const TIERS = [
  { friends: 1, reward: '25%', note: 'de descuento en tu próximo servicio' },
  { friends: 2, reward: '50%', note: 'de descuento en tu servicio' },
  { friends: 3, reward: '75%', note: 'de descuento en tu servicio' },
  { friends: 4, reward: 'GRATIS', note: '¡tu servicio es gratis!' },
];

const TERMS = [
  'Las personas recomendadas deben ser clientas nuevas.',
  'El descuento se aplica a tu siguiente servicio por cada recomendación que concrete su cita.',
  'Los descuentos son acumulables hasta alcanzar el beneficio correspondiente.',
  'El servicio gratis se aplica al cuarto referido.',
  'No es acumulable con otras promociones ni se puede canjear por efectivo.',
];

const WA_TEXT = encodeURIComponent(
  '¡Hola MINJIN! ♡ Quiero participar en la promo "Entre más amigas traigas, más ahorras". ¿Cómo registro a mis amigas?',
);

export function ReferralPromo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7 }}
      className="glass-coquette mt-16 grid items-center gap-10 overflow-hidden rounded-[2.5rem] p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]"
    >
      <a
        href="assets/promos/referidos.webp"
        target="_blank"
        rel="noopener noreferrer"
        className="group mx-auto block w-full max-w-sm overflow-hidden rounded-[2rem] shadow-[0_24px_60px_-24px_rgba(176,103,118,0.55)]"
        aria-label="Ver flyer completo de la promo de referidas"
      >
        <img
          src="assets/promos/referidos.webp"
          alt="Flyer: Entre más amigas traigas, más ahorras"
          loading="lazy"
          className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </a>

      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-[#FDE4EA] px-4 py-1.5 text-xs font-semibold tracking-[0.24em] text-[#B06776] uppercase">
          <Users className="h-3.5 w-3.5 text-[#D4AF6A]" />
          Promo Referidas
        </span>
        <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight font-semibold text-[#3E1824] sm:text-5xl">
          ¡Entre más amigas traigas,{' '}
          <span className="font-[family-name:var(--font-script)] font-normal text-[#B06776]">
            más ahorras!
          </span>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#6B3A48] sm:text-base">
          Recomienda nuestro estudio y gana increíbles descuentos en tus servicios ♡
        </p>

        <ul className="mt-7 space-y-3">
          {TIERS.map((t, i) => (
            <motion.li
              key={t.friends}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.15 + i * 0.1 }}
              className={`flex flex-wrap items-center gap-x-4 gap-y-0.5 rounded-[1.75rem] px-6 py-3 sm:flex-nowrap sm:rounded-full sm:px-7 ${
                t.reward === 'GRATIS'
                  ? 'bg-gradient-to-r from-[#B06776] to-[#E898AA] text-white shadow-lg'
                  : 'bg-[#FDE4EA]/80 text-[#3E1824]'
              }`}
            >
              <span className="shrink-0 font-[family-name:var(--font-display)] text-lg whitespace-nowrap sm:w-44 sm:text-xl">
                Trae a <strong className="text-2xl">{t.friends}</strong> {t.friends === 1 ? 'amiga' : 'amigas'}
              </span>
              <span
                className={`font-[family-name:var(--font-display)] text-3xl font-bold sm:text-4xl ${
                  t.reward === 'GRATIS' ? 'text-white' : 'text-[#B06776]'
                }`}
              >
                {t.reward}
              </span>
              <span className={`w-full text-xs leading-snug sm:w-auto sm:text-sm ${t.reward === 'GRATIS' ? 'text-white/90' : 'text-[#6B3A48]'}`}>
                {t.note}
              </span>
            </motion.li>
          ))}
        </ul>

        <p className="mt-6 flex items-center gap-2 font-[family-name:var(--font-script)] text-3xl text-[#B06776]">
          ¡Así de fácil! <Heart className="h-5 w-5" />
        </p>
        <p className="text-sm text-[#6B3A48]">
          Recomienda, consiente a tus amigas y disfruta de nuestros servicios pagando cada vez menos.
        </p>

        <a
          href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${WA_TEXT}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#B06776] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#3E1824]"
        >
          Quiero mi descuento ♡
        </a>

        <ul className="mt-6 space-y-1 text-[11px] leading-relaxed text-[#7D4B59]">
          {TERMS.map((term) => (
            <li key={term}>• {term}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
