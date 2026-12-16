import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Sparkles, ShieldCheck, CalendarHeart, HeartHandshake } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { MagneticButton } from './MagneticButton';

interface ScrollGloveShowcaseProps {
  onOpenBooking: (service?: string) => void;
}

export function ScrollGloveShowcase({ onOpenBooking }: ScrollGloveShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    mass: 0.5,
  });

  // Large background pink gloves rising from the bottom edge as the user scrolls
  const gloveY = useTransform(smoothProgress, [0.02, 0.52, 0.96], [280, -10, -145]);
  const gloveRotate = useTransform(smoothProgress, [0.02, 0.52, 0.96], [-6.5, 0.8, 4.5]);
  const gloveScale = useTransform(smoothProgress, [0.02, 0.52, 0.96], [0.88, 1.04, 1.09]);
  const gloveOpacity = useTransform(smoothProgress, [0, 0.16, 0.84, 1], [0.15, 1, 0.95, 0.35]);
  const auraScale = useTransform(smoothProgress, [0.1, 0.55, 0.9], [0.78, 1.2, 0.96]);
  const bgWordX = useTransform(smoothProgress, [0, 1], ['-9%', '9%']);

  const easeSmooth = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="estudio"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#2A0E19] via-[#401527] to-[#230B14] py-24 text-[#FDF9F8] sm:py-32 lg:py-36"
    >
      {/* Dynamic Ambient Glow behind the rising gloves */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scale: auraScale }}
        className="pointer-events-none absolute top-[56%] left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.42)_0%,rgba(232,152,170,0.2)_45%,transparent_72%)] blur-[78px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#D4AF6A]/20 blur-[100px]"
      />

      {/* Subtle Background Watermark Typography */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { x: bgWordX }}
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap font-[family-name:var(--font-display)] text-[18vw] font-bold tracking-[0.14em] text-white/[0.04] select-none"
      >
        MINJIN ✦ GLAM STUDIO ✦ ABIERTO
      </motion.div>

      {/* ================================================================
          BACKGROUND STAGE: Giant Transparent Pink Gloves Rising on Scroll
          (Outside any card, spanning the section background)
         ================================================================ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] flex items-end justify-center overflow-hidden"
      >
        <motion.img
          src="assets/custom/pink-gloves-cutout.png"
          alt=""
          style={
            prefersReducedMotion
              ? {
                  filter:
                    'drop-shadow(0 28px 46px rgba(236, 72, 153, 0.45)) drop-shadow(0 0 26px rgba(249, 184, 206, 0.34))',
                }
              : {
                  y: gloveY,
                  rotate: gloveRotate,
                  scale: gloveScale,
                  opacity: gloveOpacity,
                  filter:
                    'drop-shadow(0 28px 46px rgba(236, 72, 153, 0.5)) drop-shadow(0 0 26px rgba(249, 184, 206, 0.36))',
                }
          }
          className="w-[320px] max-w-[90vw] select-none object-contain opacity-50 sm:w-[430px] sm:opacity-60 lg:w-[500px] lg:opacity-95 xl:w-[560px]"
        />

        {/* Soft bottom vignette so the glove wrist blends seamlessly into the dark velvet base */}
        <div className="absolute right-0 bottom-0 left-0 h-28 bg-gradient-to-t from-[#230B14] via-[#230B14]/70 to-transparent sm:h-32" />
      </div>

      {/* Floating ambient champagne sparkles (decorative only) */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            aria-hidden="true"
            animate={{ y: [-7, 9, -7], opacity: [0.45, 0.95, 0.45] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-[26%] left-[46%] z-[3] hidden text-[#D4AF6A] lg:block"
          >
            <Sparkles className="h-6 w-6 drop-shadow-[0_0_12px_rgba(212,175,106,0.9)]" />
          </motion.div>
          <motion.div
            aria-hidden="true"
            animate={{ y: [8, -8, 8], opacity: [0.35, 0.85, 0.35] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            className="pointer-events-none absolute top-[54%] right-[44%] z-[3] hidden text-[#F9B8CE] lg:block"
          >
            <Sparkles className="h-5 w-5 drop-shadow-[0_0_10px_rgba(249,184,206,0.85)]" />
          </motion.div>
        </>
      )}

      {/* ================================================================
          FOREGROUND CONTENT: Cards & Copy Staggered Around the Rising Glove
         ================================================================ */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.72, ease: easeSmooth }}
          className="mb-12 text-center sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F472B6]/45 bg-[#EC4899]/15 px-4 py-1.5 text-xs font-semibold tracking-[0.24em] text-[#FBCFE8] uppercase shadow-[0_0_24px_rgba(236,72,153,0.35)] backdrop-blur-sm">
            <span className="h-2 w-2 animate-ping rounded-full bg-[#F472B6]" />
            ¡Estamos Abiertos! · Cuernavaca
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold text-white drop-shadow-[0_4px_20px_rgba(35,11,20,0.65)] sm:text-5xl lg:text-6xl">
            Arte, Higiene &{' '}
            <span className="font-[family-name:var(--font-script)] text-5xl font-normal text-[#F9B8CE] sm:text-6xl lg:text-7xl">
              Precisión Glam
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#FDE4EA]/85 drop-shadow-[0_2px_10px_rgba(35,11,20,0.75)] sm:text-base">
            Cada detalle cuenta: guantes nuevos en cada cita, herramientas limpias y desinfectadas antes de cada
            servicio y manos expertas listas para transformar tus uñas y pestañas.
          </p>
        </motion.div>

        <div className="grid items-center gap-7 lg:min-h-[540px] lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Custom "MINJIN ¡Te esperamos! ♡" Glove Card (slides in from left) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -42, y: 18 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: easeSmooth }}
            className="lg:col-span-4"
          >
            <TiltCard
              maxTilt={8}
              className="glass-velvet group overflow-hidden rounded-[2rem] border-[#F472B6]/35 bg-[#2A0E19]/75 p-3 shadow-[0_28px_70px_-18px_rgba(236,72,153,0.48)]"
            >
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <img
                  src="assets/custom/glove-minjin-te-esperamos.jpg"
                  alt="MINJIN ¡Te esperamos! ♡ — Estudio abierto en Cuernavaca"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#240D15]/88 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 rounded-full bg-[#EC4899]/90 px-3.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow-[0_0_20px_rgba(236,72,153,0.75)]">
                  Agenda Abierta
                </div>
                <div className="absolute right-4 bottom-4 left-4">
                  <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                    ¡Te esperamos en MINJIN! ♡
                  </p>
                  <p className="mt-1 text-xs text-[#FDE4EA]/90">
                    Aparta tu horario de diciembre por WhatsApp al +52 777 499 5211.
                  </p>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* CENTER OPEN STAGE: Intentionally empty corridor on desktop so the rising pink gloves shine */}
          <div aria-hidden="true" className="hidden lg:col-span-4 lg:block lg:min-h-[480px]" />

          {/* RIGHT COLUMN: Precision Macro + Hygiene Standards + CTA (staggered slide-in from right & bottom) */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 42, y: 14 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.72, delay: 0.12, ease: easeSmooth }}
            >
              <TiltCard
                maxTilt={7}
                className="glass-velvet overflow-hidden rounded-[1.8rem] border-[#F472B6]/25 bg-[#2A0E19]/75 p-3 shadow-[0_22px_55px_-18px_rgba(219,39,119,0.5)]"
              >
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="group relative overflow-hidden rounded-2xl">
                    <img
                      src="assets/editorial/tools-magenta-glass.jpg"
                      alt="Herramientas de pestañas limpias y desinfectadas"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-medium text-[#FBCFE8] backdrop-blur-md">
                      Herramienta Pro
                    </span>
                  </div>
                  <div className="group relative overflow-hidden rounded-2xl">
                    <img
                      src="assets/editorial/lashes-application-macro.jpg"
                      alt="Aplicación precisa de pestañas"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-medium text-[#FBCFE8] backdrop-blur-md">
                      Pelo a Pelo
                    </span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 34 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.72, delay: 0.22, ease: easeSmooth }}
              className="glass-velvet rounded-[1.8rem] bg-[#2A0E19]/78 p-6"
            >
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EC4899]/20 text-[#F9B8CE]">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">Bioseguridad & Limpieza Total</p>
                    <p className="text-xs text-[#FDE4EA]/78">
                      Limpieza y desinfección de herramientas en cada cita y material desechable nuevo por clienta.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D4AF6A]/20 text-[#F3D39C]">
                    <HeartHandshake className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">Cuidado de tu Uña y Pestaña Natural</p>
                    <p className="text-xs text-[#FDE4EA]/78">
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
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
