import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  Sparkles,
  CalendarHeart,
  MapPin,
  Clock,
  ArrowUpRight,
  Eye,
  Heart,
  ChevronDown,
  MessageCircleHeart,
  Instagram,
  CheckCircle2,
  X,
  Star,
} from 'lucide-react';
import { HeroScene3D } from './components/HeroScene3D';
import { GlamLab3D } from './components/GlamLab3D';
import { TiltCard } from './components/TiltCard';
import { MagneticButton } from './components/MagneticButton';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { BookingModal } from './components/BookingModal';
import { ScrollGloveShowcase } from './components/ScrollGloveShowcase';
import { EditorialLookbook } from './components/EditorialLookbook';
import { PoliciesMorph3D } from './components/PoliciesMorph3D';
import {
  FAQ_ITEMS,
  OFFICIAL_BRAND_GALLERY,
  PROMO_ITEMS,
  SERVICES,
  STUDIO_INFO,
} from './data/studioData';

function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 950;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * value);
      if (current !== start) {
        start = current;
        setDisplay(current);
      }
      if (progress < 1) requestAnimationFrame(tick);
    };

    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

const HERO_LETTERS = STUDIO_INFO.brandName.split('');
const MARQUEE_TOKENS = [
  'PROMOCIONES X INAUGURACIÓN',
  'GEL + RUBBER $150',
  'GEL MANOS + PIES $200',
  'PESTAÑAS WISPY & GLAM',
  'AGENDA DICIEMBRE ABIERTA',
  'CUERNAVACA · MORELOS',
];

export function App() {
  const [activeCategory, setActiveCategory] = useState<'unas' | 'pestanas'>('unas');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState('Promo Gel + Rubber ($150)');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string } | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openBooking = (serviceName = 'Agenda Diciembre — Uñas / Pestañas') => {
    setBookingService(serviceName);
    setBookingOpen(true);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3600);
  };

  const filteredServices = SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="relative min-h-screen bg-[#FDF9F8] text-[#3E1824]">
      <Preloader />
      <CustomCursor />
      <Navbar onOpenBooking={openBooking} />

      {/* ============================================================
          1. HERO SECTION — 3D WebGL Disco Star + Kinetic Typography
         ============================================================ */}
      <section
        id="inicio"
        className="aurora-mesh editorial-grain relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32"
      >
        <HeroScene3D />

        {/* Subtle luminous gradient vignette so copy stays razor-sharp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#FDF9F8]/90 via-[#FDF9F8]/55 to-transparent lg:via-[#FDF9F8]/35"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* Season Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.15 }}
              className="glass-coquette inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.2em] text-[#B06776] uppercase"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E898AA]" />
              <span>Inauguración · Cuernavaca, Morelos</span>
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
            </motion.div>

            {/* Kinetic Split-Text Brand Wordmark (#79, #81, #82, #92) */}
            <div className="mt-7">
              <h1 className="flex flex-wrap items-baseline font-[family-name:var(--font-display)] text-7xl font-medium tracking-[0.12em] sm:text-8xl lg:text-[7.2rem] lg:leading-[0.95]">
                {HERO_LETTERS.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ opacity: 0, y: 42, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.7,
                      delay: 1.2 + idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-shimmer-glam inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </h1>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 1.65 }}
                className="mt-3 flex items-center gap-4 text-xs font-semibold tracking-[0.38em] text-[#B06776] uppercase sm:text-sm"
              >
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E898AA] sm:w-14" />
                <span>{STUDIO_INFO.subtitle}</span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E898AA] sm:w-14" />
              </motion.div>
            </div>

            {/* Slogan + Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.78 }}
              className="mt-6 max-w-xl font-[family-name:var(--font-display)] text-3xl font-medium italic text-[#4A1F2B] sm:text-4xl"
            >
              “{STUDIO_INFO.slogan}”
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.88 }}
              className="mt-3 max-w-lg text-base leading-relaxed text-[#6B3A48] sm:text-lg"
            >
              Estudio boutique especializado en <strong>uñas aesthetic</strong> y{' '}
              <strong>pestañas que hipnotizan</strong>. Lujo coquette, brillo espejo y promociones de
              inauguración con agenda abierta para Diciembre.
            </motion.p>

            {/* Dual Magnetic CTAs (#25) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.98 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                variant="primary"
                onClick={() => openBooking('Promo Gel + Rubber ($150)')}
              >
                <CalendarHeart className="h-4 w-4" />
                Agenda tu cita Diciembre ♡
              </MagneticButton>

              <MagneticButton variant="secondary" href="#lab-3d">
                <Sparkles className="h-4 w-4 text-[#D4AF6A]" />
                Explorar Acabados 3D
              </MagneticButton>
            </motion.div>

            {/* Animated Metrics Strip (#95 Counter Animation) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 2.1 }}
              className="mt-10 grid max-w-lg grid-cols-3 gap-3 sm:gap-5"
            >
              <div className="glass-coquette rounded-2xl p-3.5 text-center sm:p-4">
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#B06776] sm:text-3xl">
                  <AnimatedCounter value={150} prefix="$" />
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#6B3A48]">Gel + Rubber</p>
              </div>
              <div className="glass-coquette rounded-2xl p-3.5 text-center sm:p-4">
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#B06776] sm:text-3xl">
                  <AnimatedCounter value={200} prefix="$" />
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#6B3A48]">Manos + Pies</p>
              </div>
              <div className="glass-coquette rounded-2xl p-3.5 text-center sm:p-4">
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#D4AF6A] sm:text-3xl">
                  <AnimatedCounter value={100} suffix="%" />
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#6B3A48]">Glam Studio</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Floating Coquette Editorial Card & Rotating Circular Seal (#91) */}
          <div className="relative hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-end">
            {/* Rotating Circular "Agenda Diciembre" Stamp */}
            <div className="relative mb-auto self-end">
              <button
                type="button"
                onClick={() => openBooking('Agenda Abierta Diciembre')}
                className="group relative flex h-28 w-28 items-center justify-center rounded-full bg-white/75 shadow-[0_14px_35px_-12px_rgba(176,103,118,0.45)] backdrop-blur-md transition-transform hover:scale-105"
              >
                <svg viewBox="0 0 120 120" className="animate-spin-slow h-24 w-24">
                  <defs>
                    <path
                      id="circleStampPath"
                      d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text
                    fill="#B06776"
                    fontSize="10.2"
                    fontWeight="600"
                    letterSpacing="2.8"
                  >
                    <textPath href="#circleStampPath">
                      AGENDA DICIEMBRE ✦ UÑAS & PESTAÑAS ✦
                    </textPath>
                  </text>
                </svg>
                <Heart className="absolute h-5 w-5 fill-[#E898AA] text-[#B06776] transition-transform group-hover:scale-125" />
              </button>
            </div>

            {/* Floating Glass Preview Card bottom-right */}
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 2.05 }}
              className="mt-56 w-80"
            >
              <TiltCard className="glass-coquette rounded-3xl p-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src="assets/generated/nails-glazed-coquette.jpg"
                    alt="Uñas glazed coquette MINJIN"
                    className="h-20 w-20 rounded-2xl object-cover shadow-md"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FDE4EA] px-2.5 py-0.5 text-[10px] font-semibold text-[#B06776]">
                      <Star className="h-2.5 w-2.5 fill-[#D4AF6A] text-[#D4AF6A]" />
                      Tendencia K-Glam
                    </span>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold text-[#3E1824]">
                      Glazed Coquette
                    </p>
                    <p className="text-xs text-[#6B3A48]">
                      Brillo perla + base rubber
                    </p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. INFINITE MARQUEE TICKER (#94)
         ============================================================ */}
      <div className="relative overflow-hidden border-y border-[#E898AA]/30 bg-gradient-to-r from-[#3E1824] via-[#4D1E2E] to-[#3E1824] py-4 text-[#FDE4EA]">
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((text, idx) => (
            <span
              key={`${text}-${idx}`}
              className="flex items-center gap-10 text-xs font-semibold tracking-[0.28em] uppercase sm:text-sm"
            >
              <span>{text}</span>
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
            </span>
          ))}
        </div>
      </div>

      {/* ============================================================
          3. PROMOCIONES X INAUGURACIÓN (3D Tilt Cards + Flyer Lightbox)
         ============================================================ */}
      <section id="promociones" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FDE4EA] px-4 py-1.5 text-xs font-semibold tracking-[0.24em] text-[#B06776] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
              Promociones Especiales
            </span>

            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[#3E1824] sm:text-6xl">
              Promociones ×{' '}
              <span className="outline-glam-text inline-block cursor-default font-bold tracking-[0.08em]">
                INAUGURACIÓN
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#6B3A48] sm:text-base">
              Celebramos la apertura de <strong>MINJIN GLAM STUDIO</strong> en Cuernavaca con precios
              irresistibles pensados para consentirte todo el mes.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {PROMO_ITEMS.map((promo, index) => (
              <motion.div
                key={promo.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: index * 0.12 }}
              >
                <TiltCard className="glass-coquette group flex flex-col overflow-hidden rounded-[2rem]">
                  {/* Editorial Visual Header with Hover Expansion (#26) */}
                  <div className="relative h-60 overflow-hidden bg-[#FDE4EA]">
                    <img
                      src={promo.editorialImage}
                      alt={promo.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3E1824]/65 via-transparent to-transparent" />

                    <span className="absolute top-4 left-4 rounded-full bg-white/88 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#B06776] uppercase backdrop-blur-md">
                      {promo.badge}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImage({ src: promo.flyerImage, title: `${promo.title} — Flyer Oficial` })
                      }
                      className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-black/45 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-[#B06776]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Ver flyer
                    </button>
                  </div>

                  {/* Promo Body */}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D4AF6A] uppercase">
                          {promo.tag}
                        </span>
                        <h3 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#3E1824]">
                          {promo.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-1.5 text-sm text-[#6B3A48]">{promo.subtitle}</p>

                    {/* Signature Price Presentation inspired directly by the official flyers! */}
                    <div className="my-6 flex items-center justify-center">
                      {promo.highlightColor === 'ribbon' && (
                        <div className="brush-ribbon-bg px-10 py-3 text-center">
                          <span className="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight text-white drop-shadow-sm">
                            {promo.price}
                          </span>
                          <span className="ml-1 text-xs font-semibold text-white/95">MXN</span>
                        </div>
                      )}
                      {promo.highlightColor === 'mauve' && (
                        <div className="rounded-full border-2 border-[#B06776] p-1">
                          <div className="rounded-full bg-[#B06776] px-10 py-2.5 text-center shadow-lg">
                            <span className="font-[family-name:var(--font-display)] text-5xl font-bold text-white">
                              {promo.price}
                            </span>
                            <span className="ml-1 text-xs font-semibold text-[#FDE4EA]">MXN</span>
                          </div>
                        </div>
                      )}
                      {promo.highlightColor === 'champagne' && (
                        <div className="rounded-full border border-[#D4AF6A]/60 bg-gradient-to-r from-[#FDE4EA] via-[#FFF4E2] to-[#FDE4EA] px-9 py-3 text-center shadow-inner">
                          <span className="font-[family-name:var(--font-script)] text-5xl text-[#B06776]">
                            Diciembre
                          </span>
                        </div>
                      )}
                    </div>

                    <p className="mb-6 flex-1 text-center text-xs font-medium text-[#7D4B59]">
                      {promo.details}
                    </p>

                    <MagneticButton
                      variant={promo.highlightColor === 'champagne' ? 'champagne' : 'primary'}
                      className="w-full justify-center"
                      onClick={() => openBooking(`${promo.title} (${promo.price})`)}
                    >
                      Apartar esta promo ♡
                    </MagneticButton>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          3.5 SCROLL-DRIVEN PINK GLOVES & "¡ESTAMOS ABIERTOS!" SHOWCASE
         ============================================================ */}
      <ScrollGloveShowcase onOpenBooking={openBooking} />

      {/* ============================================================
          4. 3D INTERACTIVE GLAM FINISH LAB (#10, #169, #172)
         ============================================================ */}
      <GlamLab3D onSelectFinishForBooking={(finish) => openBooking(finish)} />

      {/* ============================================================
          5. MENÚ DE SERVICIOS — Morphing Shared-Element Tabs (#98, #106)
         ============================================================ */}
      <section id="servicios" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold tracking-[0.24em] text-[#B06776] uppercase">
                Nuestro Menú Boutique
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold text-[#3E1824] sm:text-5xl">
                Especialistas en{' '}
                <span className="font-[family-name:var(--font-script)] text-5xl font-normal text-[#B06776] sm:text-6xl">
                  Uñas & Pestañas
                </span>
              </h2>
            </div>

            {/* Animated Morphing Category Switcher (#106, #132) */}
            <div className="inline-flex rounded-full border border-[#E898AA]/40 bg-white/80 p-1.5 shadow-sm backdrop-blur-md">
              {[
                { key: 'unas' as const, label: '💅 Uñas & Rubber Gel' },
                { key: 'pestanas' as const, label: '✨ Pestañas Glam' },
              ].map((tab) => {
                const active = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveCategory(tab.key)}
                    className={`relative rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                      active ? 'text-white' : 'text-[#5C2A36] hover:text-[#B06776]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="serviceTabPill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B06776] to-[#D48395] shadow-md"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32 }}
              className="mt-12 grid gap-6 md:grid-cols-2"
            >
              {filteredServices.map((srv) => (
                <div
                  key={srv.id}
                  className="glass-coquette group relative flex flex-col justify-between rounded-[1.8rem] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B06776]/60 hover:shadow-[0_24px_55px_-20px_rgba(176,103,118,0.35)] sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {srv.isPromo && (
                          <span className="rounded-full bg-[#F9B8CE]/60 px-3 py-0.5 text-[10px] font-bold tracking-wider text-[#5C2A36] uppercase">
                            Promo Inauguración
                          </span>
                        )}
                        {srv.popular && !srv.isPromo && (
                          <span className="rounded-full bg-[#FDE4EA] px-3 py-0.5 text-[10px] font-bold tracking-wider text-[#B06776] uppercase">
                            Favorito
                          </span>
                        )}
                        {srv.duration && (
                          <span className="inline-flex items-center gap-1 text-xs text-[#8A5665]">
                            <Clock className="h-3.5 w-3.5 text-[#E898AA]" />
                            {srv.duration}
                          </span>
                        )}
                      </div>
                      <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#B06776] sm:text-3xl">
                        {srv.price}
                      </span>
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#3E1824] sm:text-3xl">
                      {srv.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B3A48]">{srv.description}</p>

                    <ul className="mt-4 space-y-1.5">
                      {srv.includes.map((inc) => (
                        <li key={inc} className="flex items-center gap-2 text-xs text-[#5C2A36]">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#E898AA]" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E898AA]/25 pt-4">
                    <span className="text-xs font-medium text-[#9A6070]">
                      Higiene profesional · Productos premium
                    </span>
                    <button
                      type="button"
                      onClick={() => openBooking(`${srv.name} (${srv.price})`)}
                      className="inline-flex items-center gap-1 text-xs font-bold tracking-wider text-[#B06776] uppercase transition group-hover:translate-x-1"
                    >
                      Agendar
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ============================================================
          5.5 NUESTRAS POLÍTICAS — Scroll-Morph 3D
         ============================================================ */}
      <PoliciesMorph3D />

      {/* ============================================================
          6. GALERÍA EDITORIAL + BEFORE/AFTER SLIDER + BENTO GRID (#62, #69, #78, #176)
         ============================================================ */}
      <section
        id="galeria"
        className="relative overflow-hidden bg-gradient-to-b from-[#FDF9F8] via-[#FDE4EA]/55 to-[#FDF9F8] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold tracking-[0.24em] text-[#B06776] uppercase">
                Inspiración & Estética MINJIN
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold text-[#3E1824] sm:text-5xl">
                El Efecto{' '}
                <span className="font-[family-name:var(--font-script)] text-5xl font-normal text-[#B06776] sm:text-6xl">
                  Coquette Glam
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#6B3A48]">
              Compara nuestros dos estilos favoritos deslizando la pantalla y descubre el ambiente
              boutique pensado para que cada cita sea tu momento de autocuidado.
            </p>
          </div>

          {/* Bento Grid (#176) */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Interactive Before/After Slider (#78) */}
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(8% 0% 8% 0% round 2rem)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 2rem)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <BeforeAfterSlider
                leftImage="assets/generated/nails-rubber-minimal.jpg"
                rightImage="assets/generated/nails-glazed-coquette.jpg"
                leftLabel="Rubber Natural · $150"
                rightLabel="Glazed Coquette Pearl"
              />
            </motion.div>

            {/* Right Bento Cluster */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {/* Lashes Card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65 }}
                className="group relative overflow-hidden rounded-[2rem] border border-[#E898AA]/30 shadow-lg"
              >
                <img
                  src="assets/generated/lashes-wispy-glam.jpg"
                  alt="Pestañas Wispy estilo K-Beauty MINJIN"
                  className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-108 sm:h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3E1824]/80 via-transparent to-transparent" />
                <div className="absolute right-5 bottom-5 left-5 text-white">
                  <span className="rounded-full bg-[#F9B8CE]/30 px-3 py-1 text-[10px] font-semibold tracking-widest uppercase backdrop-blur-md">
                    Miradas Protagonistas
                  </span>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold">
                    Pestañas Wispy & Cat-Eye
                  </p>
                </div>
              </motion.div>

              {/* Official Brand Flyers Mini Showcase */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="glass-coquette flex flex-col justify-between rounded-[2rem] p-5"
              >
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#B06776] uppercase">
                    Material Oficial
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#3E1824]">
                    Flyers de Inauguración
                  </h3>
                  <p className="mt-1 text-xs text-[#6B3A48]">
                    Toca cualquiera para verlo en pantalla completa.
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {OFFICIAL_BRAND_GALLERY.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLightboxImage({ src: item.src, title: item.title })}
                      className="group relative aspect-square overflow-hidden rounded-2xl border border-[#E898AA]/30 bg-white"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#3E1824]/0 transition group-hover:bg-[#3E1824]/35">
                        <Eye className="h-5 w-5 text-white opacity-0 transition group-hover:opacity-100" />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Wide Studio Ambiance Card with Ken Burns (#69) */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="relative overflow-hidden rounded-[2rem] border border-[#E898AA]/30 shadow-lg sm:col-span-2"
              >
                <div className="h-60 overflow-hidden sm:h-64">
                  <img
                    src="assets/studio/estudio-panoramica.jpg"
                    alt="Instalaciones de MINJIN GLAM STUDIO en Cuernavaca: sillón de pedicure rosa, estación de manicure y ventanal"
                    className="animate-ken-burns h-full w-full object-cover object-[center_55%]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#3E1824]/80 via-[#3E1824]/30 to-transparent" />
                <div className="absolute inset-y-0 left-0 flex max-w-md flex-col justify-center p-6 text-white sm:p-8">
                  <span className="text-[10px] font-semibold tracking-[0.26em] text-[#F9B8CE] uppercase">
                    Vibe Aesthetic · Cuernavaca
                  </span>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-3xl font-semibold">
                    Un rincón rosa para desconectar y brillar
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#FDE4EA]/90 sm:text-sm">
                    Música chill, detalles coquette y atención personalizada para que cada visita se
                    sienta como tu ritual favorito del mes.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Vibrant Editorial Lookbook (Uñas 2027, Pestañas Pink/Neon/Gold & Backstage) */}
          <EditorialLookbook
            onPreviewImage={(img) => setLightboxImage(img)}
            onBookStyle={(style) => openBooking(style)}
          />
        </div>
      </section>

      {/* ============================================================
          7. AGENDA DICIEMBRE & UBICACIÓN GOOGLE MAPS (#183 Split Layout)
         ============================================================ */}
      <section id="agenda" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="glass-coquette overflow-hidden rounded-[2.5rem] p-6 sm:p-10 lg:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Official December Flyer Showcase */}
              <div className="lg:col-span-5">
                <TiltCard maxTilt={7} className="overflow-hidden rounded-[2rem] border-4 border-white shadow-[0_24px_60px_-18px_rgba(176,103,118,0.45)]">
                  <img
                    src="assets/brand/flyer-diciembre.jpeg"
                    alt="Agenda abierta para Diciembre — MINJIN GLAM STUDIO"
                    className="w-full cursor-pointer object-cover"
                    onClick={() =>
                      setLightboxImage({
                        src: 'assets/brand/flyer-diciembre.jpeg',
                        title: 'Agenda Abierta para Diciembre — MINJIN GLAM STUDIO',
                      })
                    }
                  />
                </TiltCard>
              </div>

              {/* Location & Direct Booking Column */}
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FDE4EA] px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#B06776] uppercase">
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF6A]" />
                  Visítanos en Cuernavaca
                </span>

                <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold text-[#3E1824] sm:text-5xl">
                  Agenda abierta para{' '}
                  <span className="font-[family-name:var(--font-script)] text-5xl font-normal text-[#B06776] sm:text-6xl">
                    Diciembre
                  </span>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#6B3A48] sm:text-base">
                  ¡Asegura tu cita para posadas, cenas navideñas y Año Nuevo y comienza el mes
                  luciendo increíble! Estamos en una ubicación súper céntrica y accesible en el norte
                  de Cuernavaca.
                </p>

                {/* Location + Hours Cards */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-[#E898AA]/35 bg-white/85 p-5">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#B06776] uppercase">
                      <MapPin className="h-4 w-4" />
                      Dirección
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#3E1824]">
                      {STUDIO_INFO.addressLine}
                    </p>
                    <p className="text-xs text-[#6B3A48]">{STUDIO_INFO.cityLine}</p>
                    <p className="mt-2 text-xs font-semibold text-[#4A1F2B]">
                      WhatsApp:{' '}
                      <a
                        href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#B06776] underline-offset-2 hover:underline"
                      >
                        {STUDIO_INFO.whatsappDisplay}
                      </a>
                    </p>
                    <a
                      href={STUDIO_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#B06776] underline-offset-4 hover:underline"
                    >
                      Abrir ruta en Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="rounded-3xl border border-[#E898AA]/35 bg-white/85 p-5">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#B06776] uppercase">
                      <Clock className="h-4 w-4" />
                      Horarios sugeridos
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#5C2A36]">
                      {STUDIO_INFO.hours.map((h) => (
                        <li key={h.days} className="flex justify-between gap-2">
                          <span className="font-semibold">{h.days}:</span>
                          <span>{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Interactive Google Maps Embed */}
                <div className="mt-5 overflow-hidden rounded-3xl border border-[#E898AA]/40 shadow-inner">
                  <iframe
                    title="Ubicación de MINJIN GLAM STUDIO en Cuernavaca"
                    src={`https://maps.google.com/maps?q=${STUDIO_INFO.coordinates.lat},${STUDIO_INFO.coordinates.lng}&z=16&output=embed`}
                    className="h-52 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <div className="mt-6 flex flex-wrap gap-3.5">
                  <MagneticButton
                    variant="primary"
                    onClick={() => openBooking('Agenda Diciembre — Uñas y/o Pestañas')}
                  >
                    <CalendarHeart className="h-4 w-4" />
                    Reservar mi cita ahora ♡
                  </MagneticButton>

                  <MagneticButton
                    variant="secondary"
                    href={STUDIO_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin className="h-4 w-4 text-[#B06776]" />
                    Ver en Google Maps
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          8. PREGUNTAS FRECUENTES — Animated Accordion (#133)
         ============================================================ */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold tracking-[0.24em] text-[#B06776] uppercase">
              Resolvemos tus dudas
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold text-[#3E1824]">
              Preguntas Frecuentes
            </h2>
          </div>

          <div className="mt-10 space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className="glass-coquette overflow-hidden rounded-3xl transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#3E1824]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#B06776] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-[#6B3A48]">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          9. FOOTER EDITORIAL
         ============================================================ */}
      <footer className="relative border-t border-[#E898AA]/30 bg-[#260E16] py-16 text-[#FDE4EA]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-3 md:items-center">
            <div>
              <p className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-[0.14em] text-[#F4A9BD]">
                {STUDIO_INFO.brandName}
              </p>
              <p className="mt-1 text-[10px] font-semibold tracking-[0.34em] text-[#FDE4EA]/75 uppercase">
                — {STUDIO_INFO.subtitle} —
              </p>
              <p className="mt-3 text-xs text-[#FDE4EA]/70">{STUDIO_INFO.slogan}</p>
            </div>

            <div className="flex flex-wrap gap-5 text-xs tracking-wider text-[#FDE4EA]/80 uppercase md:justify-center">
              <a href="#promociones" className="hover:text-[#F9B8CE]">
                Promos
              </a>
              <a href="#lab-3d" className="hover:text-[#F9B8CE]">
                Lab 3D
              </a>
              <a href="#servicios" className="hover:text-[#F9B8CE]">
                Servicios
              </a>
              <a href="#galeria" className="hover:text-[#F9B8CE]">
                Galería
              </a>
              <a href="#agenda" className="hover:text-[#F9B8CE]">
                Ubicación
              </a>
            </div>

            <div className="flex items-center gap-3 md:justify-end">
              <a
                href={STUDIO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F9B8CE]/30 bg-white/5 text-[#F9B8CE] transition hover:bg-[#B06776] hover:text-white"
              >
                <MapPin className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => openBooking('Contacto desde Instagram / Web')}
                aria-label="Instagram y Citas"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F9B8CE]/30 bg-white/5 text-[#F9B8CE] transition hover:bg-[#B06776] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => openBooking('Agenda Diciembre')}
                className="rounded-full bg-[#F9B8CE] px-5 py-2.5 text-xs font-bold text-[#3E1824] transition hover:bg-white"
              >
                Agenda ahora ♡
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-[#FDE4EA]/55 sm:flex-row">
            <p>© {new Date().getFullYear()} {STUDIO_INFO.fullName}. Cuernavaca, Morelos · WhatsApp {STUDIO_INFO.whatsappDisplay}</p>
            <p>Uñas · Rubber Gel · Pestañas Glam</p>
          </div>
        </div>
      </footer>

      {/* ============================================================
          FLOATING ACTION BUTTON (#144) — Quick Booking
         ============================================================ */}
      <motion.button
        type="button"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.2, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => openBooking('Agenda Diciembre — WhatsApp')}
        aria-label="Agendar cita rápida"
        className="fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#B06776] via-[#D47F92] to-[#B06776] px-5 py-3.5 text-xs font-semibold text-white shadow-[0_16px_38px_-8px_rgba(176,103,118,0.8)] sm:right-7 sm:bottom-7"
      >
        <MessageCircleHeart className="h-4 w-4" />
        <span className="hidden sm:inline">Agenda ahora ♡</span>
      </motion.button>

      {/* ============================================================
          BOOKING MODAL + FLYER LIGHTBOX + TOAST (#104, #143)
         ============================================================ */}
      <BookingModal
        open={bookingOpen}
        initialService={bookingService}
        onClose={() => setBookingOpen(false)}
        onNotify={showToast}
      />

      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#200A12]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-xl overflow-hidden rounded-3xl border border-[#F9B8CE]/40 bg-[#FDF9F8] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Cerrar imagen"
                className="absolute top-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#3E1824]/80 text-white hover:bg-[#B06776]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[78vh] w-full rounded-2xl object-contain"
              />
              <p className="mt-2.5 text-center font-[family-name:var(--font-display)] text-lg font-semibold text-[#3E1824]">
                {lightboxImage.title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="fixed bottom-20 left-1/2 z-[100] -translate-x-1/2 rounded-full border border-[#F9B8CE]/50 bg-[#3E1824] px-6 py-3 text-xs font-medium text-[#FDF9F8] shadow-2xl"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
