import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Facebook, Headset, Instagram, Mail, MessageCircle, Phone, Share2, UserPlus, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

/**
 * Botones fijos sobre el de "Agenda ahora":
 * - Compartir: abre el menú nativo del teléfono/equipo (Web Share API) y, si no existe, copia el enlace.
 * - Contáctanos: despliega llamar, WhatsApp, guardar contacto, correo y redes.
 */
export function FloatingActions({ onNotify }: { onNotify: (msg: string) => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('pointerdown', close);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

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

  const phone = `+${STUDIO_INFO.whatsappNumber}`;
  const options = [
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
    { label: 'Instagram', sub: STUDIO_INFO.instagramHandle, href: STUDIO_INFO.instagramUrl, Icon: Instagram, external: true },
    { label: 'Facebook', sub: 'MINJIN Glam Studio', href: STUDIO_INFO.facebookUrl, Icon: Facebook, external: true },
  ];

  const roundBtn =
    'flex h-12 w-12 items-center justify-center rounded-full border border-[#F9B8CE]/60 bg-[#FDF9F8]/95 text-[#B06776] shadow-[0_12px_28px_-10px_rgba(176,103,118,0.7)] backdrop-blur-md transition hover:bg-[#B06776] hover:text-white';

  return (
    <div ref={rootRef} className="fixed right-5 bottom-[5.25rem] z-40 flex flex-col items-end gap-3 sm:right-7 sm:bottom-[6.25rem]">
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="mb-1 w-64 overflow-hidden rounded-3xl border border-[#F9B8CE]/50 bg-[#FDF9F8] p-2 shadow-[0_24px_60px_-18px_rgba(62,24,36,0.55)]"
          >
            {options.map(({ label, sub, href, Icon, external, download }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(download ? { download: 'MINJIN-GLAM-STUDIO.vcf' } : {})}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition hover:bg-[#FDE4EA]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E898AA] to-[#B06776] text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-[#3E1824]">{label}</span>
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
        transition={{ delay: 2.4, type: 'spring', stiffness: 260, damping: 20 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Cerrar opciones de contacto' : 'Contáctanos'}
        aria-expanded={open}
        title="Contáctanos"
        className={roundBtn}
      >
        {open ? <X className="h-5 w-5" /> : <Headset className="h-5 w-5" />}
      </motion.button>

      <motion.button
        type="button"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.6, type: 'spring', stiffness: 260, damping: 20 }}
        whileTap={{ scale: 0.92 }}
        onClick={share}
        aria-label="Compartir esta página"
        title="Compartir"
        className={roundBtn}
      >
        <Share2 className="h-5 w-5" />
      </motion.button>
    </div>
  );
}
