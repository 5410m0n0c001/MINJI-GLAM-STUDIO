import { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X, CalendarHeart, Sparkles } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onOpenBooking: (service?: string) => void;
}

const NAV_LINKS = [
  { label: 'Promociones', href: '#promociones' },
  { label: 'Lab 3D', href: '#lab-3d' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Políticas', href: '#politicas' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Ubicación', href: '#agenda' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Animated Top Scroll Progress Bar (#142) */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#E898AA] via-[#D4AF6A] to-[#B06776]"
      />

      <header className="fixed top-4 right-0 left-0 z-50 px-4 sm:px-6">
        <nav className="glass-coquette mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6">
          <a href="#inicio" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#FDE4EA] to-[#F9B8CE] text-[#B06776] shadow-inner transition-transform duration-300 group-hover:rotate-12">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="leading-none">
              <span className="block font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[0.14em] text-[#B06776]">
                {STUDIO_INFO.brandName}
              </span>
              <span className="block text-[9px] font-semibold tracking-[0.3em] text-[#B06776]/80 uppercase">
                {STUDIO_INFO.subtitle}
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-sm font-medium text-[#4A1F2B]/85 transition-colors hover:text-[#B06776] after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#E898AA] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <MagneticButton
              variant="primary"
              className="!px-5 !py-2.5 !text-xs"
              onClick={() => onOpenBooking('Agenda Diciembre — Uñas / Pestañas')}
            >
              <CalendarHeart className="h-3.5 w-3.5" />
              Agendar Diciembre
            </MagneticButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Abrir menú"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDE4EA] text-[#4A1F2B] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="glass-coquette mx-auto mt-3 max-w-md rounded-3xl p-5 md:hidden"
            >
              <ul className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-2xl px-4 py-2.5 text-base font-medium text-[#4A1F2B] hover:bg-[#FDE4EA]/70"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking('Agenda Diciembre — Uñas / Pestañas');
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B06776] to-[#D48395] px-5 py-3 text-sm font-semibold text-white shadow-lg"
              >
                <CalendarHeart className="h-4 w-4" />
                Agenda ahora ♡
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
