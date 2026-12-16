import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { playSfx, preloadSfx, unlockSfx } from '../lib/sfx';

// Secuencia de entrada (segundos desde el toque en "Adelante"):
// 0 riser mientras se escribe la frase → 3.3 reflexión → 4.3 frase en coreano →
// 7.0 riser otra vez como transición; la cortina se abre para terminar justo en su pico.
const T = { write: 3.3, reflexion: 3.3, coreano: 4.3, transition: 7.0, transitionOffset: 1.4, open: 8.3, end: 9.2 };

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);

  // Los navegadores solo permiten sonido tras una acción del visitante:
  // la cortina espera el toque en "Adelante", que inicia la secuencia sonora y activa el audio del video.
  useEffect(() => {
    preloadSfx();
    const timer = window.setTimeout(() => setReady(true), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = visible ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [visible]);

  const start = () => {
    if (started) return;
    setStarted(true);
    unlockSfx();
    // Mientras dura la entrada, el video baja su volumen
    window.dispatchEvent(new Event('minjin:frase-inicio'));
    playSfx('riser', { volume: 0.85 });
    playSfx('reflexion', { delay: T.reflexion, volume: 0.85 });
    playSfx('coreano', { delay: T.coreano });
    playSfx('riser', { delay: T.transition, offset: T.transitionOffset, volume: 0.85 });
    window.setTimeout(() => setVisible(false), T.open * 1000);
    window.setTimeout(() => window.dispatchEvent(new Event('minjin:frase-fin')), T.end * 1000);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
          aria-label="Cargando MINJIN GLAM STUDIO"
        >
          <div className="relative flex flex-col items-center">
            {/* Animated Wordmark Reveal (#161) */}
            <motion.img
              src="assets/brand/logo/logo-transparente-wordmark.png"
              alt="MINJIN GLAM STUDIO"
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="h-24 w-auto sm:h-28"
            />

            {/* Frase manuscrita que se “escribe” de izquierda a derecha */}
            <motion.p
              initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
              animate={started ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 } : undefined}
              transition={{ duration: T.write, ease: [0.45, 0, 0.25, 1] }}
              className="mt-5 px-4 pb-2 font-[family-name:var(--font-script)] text-4xl leading-tight text-[#B06776] sm:text-5xl"
            >
              ¿Lista para brillar?
            </motion.p>

            {/* Botón de entrada: el toque habilita el sonido del sitio */}
            <AnimatePresence>
              {ready && !started && (
                <motion.button
                  type="button"
                  onClick={start}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6, transition: { duration: 0.3 } }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6 rounded-full bg-[#B06776] px-9 py-3 text-sm font-semibold tracking-[0.22em] text-white uppercase shadow-[0_14px_34px_-12px_rgba(176,103,118,0.7)] transition hover:bg-[#3E1824]"
                >
                  Adelante ♡
                </motion.button>
              )}
            </AnimatePresence>

            {/* Loading Progress Shimmer (#140) */}
            <div className={`mt-8 h-[2px] w-44 overflow-hidden rounded-full bg-[#FDE4EA] ${ready ? 'hidden' : ''}`}>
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
