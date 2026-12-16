import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { intro } from '../lib/sfx';

const VIDEO_ID = 'DbRnPngSWvA';

/* Minimal typing for the YouTube IFrame API we use. */
interface YTPlayer {
  mute(): void;
  isMuted(): boolean;
  unMute(): void;
  setVolume(v: number): void;
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getPlayerState(): number;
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
  // En móvil (sobre todo iPhone) el navegador puede rechazar el sonido activado desde la página:
  // entonces el video se vuelve tocable para que el toque llegue directo al reproductor de YouTube.
  const [needsTap, setNeedsTap] = useState(false);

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
            e.target.mute();
            // Durante la entrada el video espera en pausa
            if (!intro.done) {
              e.target.pauseVideo();
              return;
            }
            e.target.playVideo();
            if (soundRequestedRef.current && !userChoseRef.current) trySound(e.target);
          },
        },
      });
    });

    const trySound = (p: YTPlayer) => {
      p.unMute();
      p.setVolume(80);
      p.playVideo();
      setMuted(false);
      window.setTimeout(() => {
        const blocked = p.isMuted() || p.getPlayerState() !== 1;
        if (blocked) {
          setMuted(true);
          setNeedsTap(true);
        }
      }, 900);
    };

    const enableSound = (e: Event) => {
      if (userChoseRef.current || buttonRef.current?.contains(e.target as Node)) return;
      soundRequestedRef.current = true;
      if (!intro.done) {
        removeListeners(); // el sonido arranca al terminar la entrada (onIntroEnd)
        return;
      }
      const p = playerRef.current;
      if (!p) return; // si el reproductor aún carga, onReady activa el sonido
      trySound(p);
      removeListeners();
    };
    // Un toque dentro del iframe le da el foco (la ventana pierde el foco): en ese instante el
    // reproductor ya tiene la activación del usuario y sí acepta reanudar con sonido.
    const onIframeTap = () => {
      const p = playerRef.current;
      if (!p || !(document.activeElement instanceof HTMLIFrameElement)) return;
      if (userChoseRef.current) return;
      p.unMute();
      p.setVolume(80);
      p.playVideo();
      window.setTimeout(() => {
        if (!p.isMuted()) {
          setMuted(false);
          setNeedsTap(false);
        }
      }, 600);
    };
    window.addEventListener('blur', onIframeTap);

    // Mientras suena la frase en coreano de la entrada, el video baja su volumen
    // Al terminar la entrada, el video arranca desde el inicio (con sonido si el visitante ya tocó)
    const onIntroEnd = () => {
      const p = playerRef.current;
      if (!p) return; // si aún carga, onReady lo arranca
      p.seekTo(0, true);
      if (soundRequestedRef.current && !userChoseRef.current) trySound(p);
      else p.playVideo();
    };
    window.addEventListener('minjin:entrada-fin', onIntroEnd);

    const events = ['pointerdown', 'keydown', 'touchstart'] as const;
    const removeListeners = () => events.forEach((ev) => window.removeEventListener(ev, enableSound));
    events.forEach((ev) => window.addEventListener(ev, enableSound, { passive: true }));

    return () => {
      cancelled = true;
      removeListeners();
      window.removeEventListener('blur', onIframeTap);
      window.removeEventListener('minjin:entrada-fin', onIntroEnd);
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
            <div className={`${needsTap ? 'pointer-events-auto' : 'pointer-events-none'} absolute inset-0 scale-[1.02]`}>
              <div ref={hostRef} className="h-full w-full [&>iframe]:h-full [&>iframe]:w-full" />
            </div>
          </div>
          {needsTap && muted && (
            <div className="pointer-events-none absolute inset-x-0 top-4 flex justify-center">
              <span className="rounded-full bg-black/55 px-4 py-2 text-xs font-semibold text-white">
                Toca el video para escuchar ♡
              </span>
            </div>
          )}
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
