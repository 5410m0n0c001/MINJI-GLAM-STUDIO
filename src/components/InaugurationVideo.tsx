import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

const VIDEO_ID = 'DbRnPngSWvA';

/* Minimal typing for the YouTube IFrame API we use. */
interface YTPlayer {
  mute(): void;
  isMuted(): boolean;
  unMute(): void;
  setVolume(v: number): void;
  playVideo(): void;
}
declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, opts: object) => YTPlayer };
    onYouTubeIframeAPIReady?: () => void;
  }
}

function loadYouTubeApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  return new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(s);
    }
  });
}

/**
 * Video de inauguración en loop. Los navegadores bloquean el autoplay con sonido,
 * así que arranca en silencio y activa el audio en la primera interacción
 * (clic, toque o tecla) del visitante; el botón permite silenciarlo.
 */
export function InaugurationVideo() {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const userChoseRef = useRef(false);
  const soundRequestedRef = useRef(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    let cancelled = false;
    loadYouTubeApi().then(() => {
      if (cancelled || !hostRef.current || !window.YT) return;
      playerRef.current = new window.YT.Player(hostRef.current, {
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: VIDEO_ID,
          controls: 0,
          rel: 0,
          playsinline: 1,
          modestbranding: 1,
        },
        events: {
          onReady: (e: { target: YTPlayer }) => {
            if (soundRequestedRef.current && !userChoseRef.current) {
              e.target.unMute();
              e.target.setVolume(80);
              setMuted(false);
            } else {
              e.target.mute();
            }
            e.target.playVideo();
          },
        },
      });
    });

    const enableSound = (e: Event) => {
      if (userChoseRef.current || buttonRef.current?.contains(e.target as Node)) return;
      soundRequestedRef.current = true;
      const p = playerRef.current;
      if (!p) return; // si el reproductor aún carga, onReady activa el sonido
      p.unMute();
      p.setVolume(80);
      setMuted(false);
      removeListeners();
    };
    const events = ['pointerdown', 'keydown', 'touchstart'] as const;
    const removeListeners = () => events.forEach((ev) => window.removeEventListener(ev, enableSound));
    events.forEach((ev) => window.addEventListener(ev, enableSound, { passive: true }));

    return () => {
      cancelled = true;
      removeListeners();
    };
  }, []);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const p = playerRef.current;
    if (!p) return;
    userChoseRef.current = true;
    if (p.isMuted()) {
      p.unMute();
      p.setVolume(80);
      setMuted(false);
    } else {
      p.mute();
      setMuted(true);
    }
  };

  return (
    <section id="inauguracion" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8 text-center"
        >
          <span className="text-[11px] font-semibold tracking-[0.26em] text-[#B06776] uppercase">
            Inauguración · Diciembre 2026
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold text-[#3E1824] sm:text-5xl">
            Así abrimos nuestras{' '}
            <span className="font-[family-name:var(--font-script)] font-normal text-[#B06776]">puertas</span>
          </h2>
        </motion.div>

        <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-[#250D15] shadow-[0_28px_70px_-20px_rgba(176,103,118,0.55)]">
          <div className="relative aspect-video w-full">
            {/* El iframe se monta aquí; se escala un poco para ocultar la interfaz de YouTube */}
            <div className="pointer-events-none absolute inset-0 scale-[1.02]">
              <div ref={hostRef} className="h-full w-full [&>iframe]:h-full [&>iframe]:w-full" />
            </div>
          </div>
          <button
            ref={buttonRef}
            type="button"
            onClick={toggleSound}
            aria-label={muted ? 'Activar sonido del video' : 'Silenciar video'}
            className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/45 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-[#B06776]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            {muted ? 'Activar sonido' : 'Silenciar'}
          </button>
        </div>
      </div>
    </section>
  );
}
