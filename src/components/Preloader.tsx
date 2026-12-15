import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FDF9F8]"
          aria-label="Cargando MINJIN GLAM STUDIO"
        >
          {/* Subtle Blush Silk Aura */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,184,206,0.36)_0%,rgba(253,249,248,1)_65%)]" />

          <div className="relative flex flex-col items-center">
            {/* Animated SVG 4-Point Sparkle (#157, #158) */}
            <motion.svg
              width="52"
              height="52"
              viewBox="0 0 64 64"
              fill="none"
              className="mb-4"
              initial={{ scale: 0.7, rotate: -25, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.path
                d="M32 6L37.5 26.5L58 32L37.5 37.5L32 58L26.5 37.5L6 32L26.5 26.5L32 6Z"
                stroke="#B06776"
                strokeWidth="2"
                fill="rgba(249, 184, 206, 0.35)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, ease: 'easeInOut' }}
              />
            </motion.svg>

            {/* Animated Wordmark Reveal (#161) */}
            <motion.img
              src="assets/brand/logo/logo-transparente-wordmark.png"
              alt="MINJIN GLAM STUDIO"
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="h-24 w-auto sm:h-28"
            />

            {/* Loading Progress Shimmer (#140) */}
            <div className="mt-8 h-[2px] w-44 overflow-hidden rounded-full bg-[#FDE4EA]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#E898AA] via-[#D4AF6A] to-[#B06776]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
