import { useEffect, useRef, useState, type ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Facebook,
  Headset,
  Heart,
  Instagram,
  Mail,
  MessageCircle,
  MessageCircleHeart,
  Phone,
  Share2,
  UserPlus,
} from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

type MenuId = 'redes' | 'contacto';
type Option = {
  label: string;
  sub: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
  external?: boolean;
  download?: boolean;
};

const phone = `+${STUDIO_INFO.whatsappNumber}`;

const MENUS: Record<MenuId, Option[]> = {
  redes: [
    { label: 'Instagram', sub: STUDIO_INFO.instagramHandle, href: STUDIO_INFO.instagramUrl, Icon: Instagram, external: true },
    { label: 'Facebook', sub: 'MINJIN Glam Studio', href: STUDIO_INFO.facebookUrl, Icon: Facebook, external: true },
  ],
  contacto: [
    { label: 'Llamar ahora', sub: STUDIO_INFO.whatsappDisplay, href: `tel:${phone}`, Icon: Phone },
    {
      label: 'WhatsApp',
      sub: 'Escríbenos',
      href: `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent('¡Hola MINJIN! ♡ Quiero información para agendar una cita.')}`,
      Icon: MessageCircle,
      external: true,
    },
    { label: 'Guardar contacto', sub: 'Agréganos a tu agenda', href: 'minjin-glam-studio.vcf', Icon: UserPlus, download: true },
    { label: 'Correo', sub: STUDIO_INFO.email, href: `mailto:${STUDIO_INFO.email}`, Icon: Mail },
  ],
};

/**
 * Cuatro botones fijos (de arriba a abajo): Síguenos, Compartir, Contacto y Agendar.
 * La etiqueta de cada botón aparece solo al presionarlo (en los que despliegan opciones,
 * como encabezado del menú) y luego se oculta.
 */
export function FloatingActions({ onNotify, onBook }: { onNotify: (msg: string) => void; onBook: () => void }) {
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const flashTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!openMenu) return;
    const close = (e: Event) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenMenu(null);
    window.addEventListener('pointerdown', close);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [openMenu]);

  const showLabel = (id: string) => {
    setFlash(id);
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(null), 1800);
  };

  const share = async () => {
    const data = {
      title: STUDIO_INFO.fullName,
      text: `${STUDIO_INFO.fullName} · Uñas y pestañas en Cuernavaca ✨ ${STUDIO_INFO.slogan}`,
      url: STUDIO_INFO.siteUrl,
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
      } catch {
        /* la persona cerró el menú de compartir */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(data.url);
      onNotify('Enlace copiado ♡ Pégalo donde quieras compartirlo');
    } catch {
      onNotify(data.url);
    }
  };

  const toggle = (id: MenuId) => setOpenMenu((curr) => (curr === id ? null : id));

  const buttons = [
    { id: 'redes', label: 'Síguenos en redes', Icon: Heart, onClick: () => toggle('redes'), menu: 'redes' as MenuId },
    { id: 'compartir', label: 'Compartir página', Icon: Share2, onClick: share },
    { id: 'contacto', label: 'Contáctanos', Icon: Headset, onClick: () => toggle('contacto'), menu: 'contacto' as MenuId },
    { id: 'agendar', label: 'Agenda tu cita', Icon: MessageCircleHeart, onClick: onBook, primary: true },
  ];

  return (
    <div ref={rootRef} className="fixed right-4 bottom-4 z-[80] flex flex-col items-end gap-2.5 sm:right-7 sm:bottom-7 sm:gap-3">
      {buttons.map(({ id, label, Icon, onClick, menu, primary }, idx) => {
        const isOpen = menu !== undefined && openMenu === menu;
        // Los botones con menú muestran su nombre como encabezado del menú; los demás, una etiqueta breve
        const labelVisible = !menu && flash === id;
        return (
          <div key={id} className="relative flex items-center">
            {/* Etiqueta: solo al presionar, por encima de todo y legible en fondos claros y oscuros */}
            <span
              className={`pointer-events-none absolute right-full mr-3 rounded-full border border-[#E898AA] bg-white px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-[#3E1824] shadow-[0_10px_26px_-8px_rgba(62,24,36,0.55)] transition-all duration-200 ${
                labelVisible ? 'translate-x-0 opacity-100' : 'translate-x-1 opacity-0'
              }`}
            >
              {label}
            </span>

            {/* Menú desplegable a la izquierda del botón */}
            <AnimatePresence>
              {isOpen && menu && (
                <motion.ul
                  initial={{ opacity: 0, x: 12, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 8, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-full bottom-0 mr-3 w-60 origin-bottom-right overflow-hidden rounded-3xl border border-[#F9B8CE]/50 bg-[#FDF9F8] p-2 shadow-[0_24px_60px_-18px_rgba(62,24,36,0.55)]"
                >
                  <li className="mb-1 rounded-2xl bg-gradient-to-r from-[#B06776] to-[#D47F92] px-3 py-2 text-xs font-semibold tracking-[0.16em] text-white uppercase">{label}</li>
                  {MENUS[menu].map(({ label: optLabel, sub, href, Icon: OptIcon, external, download }) => (
                    <li key={optLabel}>
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        {...(download ? { download: 'MINJIN-GLAM-STUDIO.vcf' } : {})}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition hover:bg-[#FDE4EA]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E898AA] to-[#B06776] text-white">
                          <OptIcon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-[#3E1824]">{optLabel}</span>
                          <span className="block truncate text-[11px] text-[#B06776]">{sub}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 2.2 + (buttons.length - 1 - idx) * 0.12, type: 'spring', stiffness: 260, damping: 20 }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                showLabel(id);
                onClick();
              }}
              aria-label={label}
              aria-expanded={menu ? isOpen : undefined}
              className={
                primary
                  ? 'flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#B06776] via-[#D47F92] to-[#B06776] text-white shadow-[0_16px_38px_-8px_rgba(176,103,118,0.8)]'
                  : `flex h-12 w-12 items-center justify-center rounded-full border border-[#F9B8CE]/60 shadow-[0_12px_28px_-10px_rgba(176,103,118,0.7)] backdrop-blur-md transition-colors ${
                      isOpen ? 'bg-[#B06776] text-white' : 'bg-[#FDF9F8]/95 text-[#B06776] hover:bg-[#B06776] hover:text-white'
                    }`
              }
            >
              {/* Al abrir, el ícono da un giro completo en lugar de cambiar a una X */}
              <motion.span
                animate={{ rotate: isOpen ? 360 : 0, scale: isOpen ? 1.12 : 1 }}
                transition={{ type: 'spring', stiffness: 160, damping: 14 }}
                className="flex"
              >
                <Icon className={primary ? 'h-6 w-6' : 'h-5 w-5'} />
              </motion.span>
            </motion.button>
          </div>
        );
      })}
    </div>
  );
}
