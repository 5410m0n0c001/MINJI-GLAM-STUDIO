import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Sparkles, ShieldCheck, CalendarHeart, HeartHandshake } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { MagneticButton } from './MagneticButton';

interface ScrollGloveShowcaseProps {
  onOpenBooking: (service?: string) => void;
}

export function ScrollGloveShowcase({ onOpenBooking }: ScrollGloveShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    mass: 0.45,
  });

  // Dramatic scroll-driven emergence of the cutout pink gloves (#27, #28, #32, #33)
  const gloveY = useTransform(smoothProgress, [0.05, 0.55, 0.95], [170, -16, -54]);
  const gloveRotate = useTransform(smoothProgress, [0.05, 0.55, 0.95], [-9, 1.5, 5]);
  const gloveScale = useTransform(smoothProgress, [0.05, 0.5, 0.95], [0.86, 1.05, 1.02]);
  const auraScale = useTransform(smoothProgress, [0.1, 0.55, 0.9], [0.75, 1.18, 0.95]);
  const bgWordX = useTransform(smoothProgress, [0, 1], ['-10%', '10%']);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#2A0E19] via-[#401527] to-[#230B14] py-24 text-[#FDF9F8] sm:py-32"
    >
      {/* Dynamic Colorful Ambient Glow Shadows (#45, #46, #49) */}
      <motion.div
        aria-hidden="true"
        style={{ scale: auraScale }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.42)_0%,rgba(232,152,170,0.22)_45%,transparent_72%)] blur-[70px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#D4AF6A]/20 blur-[100px]"
      />

      {/* Kinetic Parallax Background Typography (#79, #33) */}
      <motion.div
        aria-hidden="true"
        style={{ x: bgWordX }}
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap font-[family-name:var(--font-display)] text-[18vw] font-bold tracking-[0.14em] text-white/[0.04] select-none"
      >
        MINJIN ✦ GLAM STUDIO ✦ ABIERTO
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F472B6]/45 bg-[#EC4899]/15 px-4 py-1.5 text-xs font-semibold tracking-[0.24em] text-[#FBCFE8] uppercase shadow-[0_0_24px_rgba(236,72,153,0.35)]">
            <span className="h-2 w-2 animate-ping rounded-full bg-[#F472B6]" />
            ¡Estamos Abiertos! · Cuernavaca
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            Arte, Higiene &{' '}
            <span className="font-[family-name:var(--font-script)] text-5xl font-normal text-[#F9B8CE] sm:text-6xl lg:text-7xl">
              Precisión Glam
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#FDE4EA]/75 sm:text-base">
            Cada detalle cuenta: guantes nuevos en cada cita, herramientas 100% esterilizadas y manos
            expertas listas para transformar tus uñas y pestañas.
          </p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* LEFT COLUMN: Custom "MINJIN ¡Te esperamos! ♡" Glove Card */}
          <div className="lg:col-span-4">
            <TiltCard
              maxTilt={8}
              className="glass-velvet group overflow-hidden rounded-[2rem] border-[#F472B6]/35 p-3 shadow-[0_28px_70px_-18px_rgba(236,72,153,0.48)]"
            >
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <img
                  src="assets/custom/glove-minjin-te-esperamos.jpg"
                  alt="MINJIN ¡Te esperamos! ♡ — Estudio abierto en Cuernavaca"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#240D15]/85 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 rounded-full bg-[#EC4899]/90 px-3.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow-[0_0_20px_rgba(236,72,153,0.75)]">
                  Agenda Abierta
                </div>
                <div className="absolute right-4 bottom-4 left-4">
                  <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                    ¡Te esperamos en MINJIN! ♡
                  </p>
                  <p className="mt-1 text-xs text-[#FDE4EA]/85">
                    Aparta tu horario de diciembre por WhatsApp al +52 777 499 5211.
                  </p>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* CENTER STAGE: Scroll-Driven Cutout Pink Gloves Emerging with Vibrant Shadow */}
          <div className="relative flex min-h-[430px] flex-col items-center justify-end overflow-hidden rounded-[2.4rem] border border-[#F472B6]/30 bg-[radial-gradient(circle_at_50%_65%,rgba(236,72,153,0.3),rgba(34,11,20,0.88))] px-4 pt-8 lg:col-span-4 lg:min-h-[540px]">
            {/* Floating Gold & Rose Sparkles behind the gloves */}
            <div className="pointer-events-none absolute top-6 left-6 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#F9B8CE] uppercase backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[#D4AF6A]" />
              Scroll Motion 3D
            </div>

            <motion.div
              aria-hidden="true"
              animate={{ y: [-6, 8, -6], opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-16 right-8 text-[#D4AF6A]"
            >
              <Sparkles className="h-7 w-7 drop-shadow-[0_0_12px_rgba(212,175,106,0.9)]" />
            </motion.div>

            {/* The Cutout Transparent Pink Gloves Rising on Scroll! */}
            <motion.img
              src="assets/custom/pink-gloves-cutout.png"
              alt="Guantes rosas profesionales MINJIN GLAM STUDIO"
              style={{
                y: gloveY,
                rotate: gloveRotate,
                scale: gloveScale,
                filter:
                  'drop-shadow(0 24px 36px rgba(236, 72, 153, 0.55)) drop-shadow(0 0 22px rgba(249, 184, 206, 0.42))',
              }}
              className="relative z-10 w-[265px] max-w-full select-none object-contain sm:w-[300px]"
            />

            {/* Bottom glow vignette blending cleanly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-20 bg-gradient-to-t from-[#240B15] via-[#240B15]/60 to-transparent"
            />
          </div>

          {/* RIGHT COLUMN: Precision Macro + Hygiene Standards + CTA */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <TiltCard
              maxTilt={7}
              className="glass-velvet overflow-hidden rounded-[1.8rem] border-[#F472B6]/25 p-3 shadow-[0_22px_55px_-18px_rgba(219,39,119,0.5)]"
            >
              <div className="grid grid-cols-2 gap-2.5">
                <div className="group relative overflow-hidden rounded-2xl">
                  <img
                    src="assets/editorial/tools-magenta-glass.jpg"
                    alt="Herramientas de pestañas esterilizadas"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-medium text-[#FBCFE8] backdrop-blur-md">
                    Herramienta Pro
                  </span>
                </div>
                <div className="group relative overflow-hidden rounded-2xl">
                  <img
                    src="assets/editorial/lashes-application-macro.jpg"
                    alt="Aplicación precisa de pestañas"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-medium text-[#FBCFE8] backdrop-blur-md">
                    Pelo a Pelo
                  </span>
                </div>
              </div>
            </TiltCard>

            <div className="glass-velvet rounded-[1.8rem] p-6">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EC4899]/20 text-[#F9B8CE]">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">Bioseguridad & Limpieza Total</p>
                    <p className="text-xs text-[#FDE4EA]/70">
                      Protocolo estricto de esterilización y material desechable nuevo por clienta.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D4AF6A]/20 text-[#F3D39C]">
                    <HeartHandshake className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">Cuidado de tu Uña y Pestaña Natural</p>
                    <p className="text-xs text-[#FDE4EA]/70">
                      Técnicas respetuosas, bases rubber flexibles y adhesivos de alta gama.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-6">
                <MagneticButton
                  variant="champagne"
                  className="w-full justify-center"
                  onClick={() => onOpenBooking('Cita en MINJIN — Uñas / Pestañas')}
                >
                  <CalendarHeart className="h-4 w-4" />
                  Agenda tu cita ahora ♡
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
