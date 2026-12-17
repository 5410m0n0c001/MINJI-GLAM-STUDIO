import { motion } from 'framer-motion';
import { Armchair, Bath, Lightbulb, PackageX, Wifi, Droplets, Sparkles } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

const INCLUDES = [
  { icon: Armchair, label: 'Mesa de manicura' },
  { icon: Sparkles, label: 'Camilla de lashista' },
  { icon: Bath, label: 'Baño' },
  { icon: Lightbulb, label: 'Luz' },
  { icon: Wifi, label: 'Internet' },
  { icon: Droplets, label: 'Agua' },
];

const WA_TEXT = encodeURIComponent(
  '¡Hola MINJIN! ♡ Soy profesional de uñas/pestañas y me interesa rentar el espacio part-time ($50 la hora). ¿Qué horarios tienen disponibles?',
);

export function SpaceRental() {
  return (
    <section id="renta" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FDE4EA] px-4 py-1.5 text-xs font-semibold tracking-[0.24em] text-[#B06776] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
            Nail Artists & Lash Artists
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[#3E1824] sm:text-6xl">
            Renta tu espacio{' '}
            <span className="font-[family-name:var(--font-script)] font-normal whitespace-nowrap text-[#B06776]">part-time</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#6B3A48] sm:text-base">
            ¿Eres manicurista, técnica en uñas o lashista independiente? Atiende a tus clientas en un estudio
            boutique en Cuernavaca, sin pagar renta mensual: solo pagas las horas que usas.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass-coquette mt-12 grid gap-10 rounded-[2.5rem] p-7 sm:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
        >
          <div className="flex flex-col items-center justify-center text-center">
            <div className="rounded-full border-2 border-[#B06776] p-1.5">
              <div className="rounded-full bg-[#B06776] px-10 py-4 shadow-lg">
                <span className="font-[family-name:var(--font-display)] text-6xl font-bold text-white">$50</span>
                <span className="ml-1 text-sm font-semibold text-[#FDE4EA]">MXN</span>
              </div>
            </div>
            <p className="mt-3 font-[family-name:var(--font-script)] text-3xl text-[#B06776]">la hora</p>
            <a
              href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${WA_TEXT}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#B06776] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#3E1824]"
            >
              Consultar horarios disponibles
            </a>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.24em] text-[#B06776] uppercase">Incluye</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {INCLUDES.map(({ icon: Icon, label }, i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 180, damping: 15, delay: 0.1 + i * 0.07 }}
                  className="flex items-center gap-2.5 rounded-2xl bg-white/75 px-4 py-3 text-sm font-medium text-[#3E1824]"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#B06776]" />
                  {label}
                </motion.li>
              ))}
            </ul>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-[#E898AA]/60 bg-[#FDE4EA]/50 px-5 py-4">
              <PackageX className="mt-0.5 h-5 w-5 shrink-0 text-[#B06776]" />
              <p className="text-sm leading-relaxed text-[#6B3A48]">
                <strong className="text-[#3E1824]">No incluye material de ningún tipo.</strong> Trae tus propios
                productos, herramientas e insumos.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
