import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface HandFrame {
  src: string;
  label: string;
}

const HAND_FRAMES: readonly HandFrame[] = [
  { src: 'assets/hand-sequence/hand-01.webp', label: 'Nude rubber base milky' },
  { src: 'assets/hand-sequence/hand-02.webp', label: 'French clásico' },
  { src: 'assets/hand-sequence/hand-03.webp', label: 'Rosa coquette glazed perla' },
  { src: 'assets/hand-sequence/hand-04.webp', label: 'Mauve / vino gel liso' },
  { src: 'assets/hand-sequence/hand-05.webp', label: 'Cat eye magnético' },
  { src: 'assets/hand-sequence/hand-06.webp', label: 'Nail art floral sencillo' },
  { src: 'assets/hand-sequence/hand-07.webp', label: 'Chrome rosa' },
  { src: 'assets/hand-sequence/hand-08.webp', label: 'Rojo clásico' },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function ScrollHand() {
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Scroll-linked visibility (hidden on hero, anatomia, policies & footer) + smooth crossfade & gentle turn
  useEffect(() => {
    let targetProgress = 0;
    let currentProgress = 0;
    let lastVisible = false;
    let lastIndex = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const computeScrollState = () => {
      const vh = window.innerHeight || 800;
      const heroEl = document.getElementById('inicio');
      const anatomiaEl = document.getElementById('anatomia');
      const policiesEl = document.getElementById('politicas');
      const footerEl = document.getElementById('footer') ?? document.querySelector('footer');

      const heroRect = heroEl?.getBoundingClientRect();
      const anatomiaRect = anatomiaEl?.getBoundingClientRect();
      const policiesRect = policiesEl?.getBoundingClientRect();
      const footerRect = footerEl?.getBoundingClientRect();

      const pastHero = heroRect ? heroRect.bottom < vh * 0.58 : window.scrollY > vh * 0.5;
      const beforeFooter = footerRect ? footerRect.top > vh * 0.72 : true;
      const inAnatomia = anatomiaRect
        ? anatomiaRect.top < vh * 0.72 && anatomiaRect.bottom > vh * 0.28
        : false;
      const inPolicies = policiesRect
        ? policiesRect.top < vh * 0.72 && policiesRect.bottom > vh * 0.28
        : false;

      const shouldShow = pastHero && beforeFooter && !inAnatomia && !inPolicies;
      if (shouldShow !== lastVisible) {
        lastVisible = shouldShow;
        setVisible(shouldShow);
      }

      // Compute normalized scroll progress from after hero to before footer
      const startY = heroEl ? heroEl.offsetTop + heroEl.offsetHeight * 0.45 : vh * 0.5;
      const endY = footerEl
        ? Math.max(startY + 1, footerEl.offsetTop - vh * 0.85)
        : Math.max(startY + 1, document.documentElement.scrollHeight - vh);

      targetProgress = clamp01((window.scrollY - startY) / (endY - startY));
    };

    const applyVisuals = (p: number, timeSec: number) => {
      if (reducedMotion) {
        // Static single frame
        imgRefs.current.forEach((img, idx) => {
          if (img) img.style.opacity = idx === 0 ? '1' : '0';
        });
        if (stageRef.current) {
          stageRef.current.style.transform = 'none';
        }
        return;
      }

      const maxIdx = HAND_FRAMES.length - 1;
      const pos = p * maxIdx;
      const nearest = Math.round(pos);
      if (nearest !== lastIndex) {
        lastIndex = nearest;
        setActiveIndex(nearest);
      }

      // Smooth crossfade between adjacent frames directly on DOM opacity (zero React churn)
      for (let i = 0; i < HAND_FRAMES.length; i++) {
        const img = imgRefs.current[i];
        if (!img) continue;
        const alpha = clamp01(1 - Math.abs(pos - i));
        img.style.opacity = alpha.toFixed(3);
      }

      // Subtle continuous turn (rotateY/rotateZ) + organic vertical floating
      if (stageRef.current) {
        const frac = pos - nearest; // -0.5 .. +0.5 around each frame center
        const rotY = Math.sin(p * Math.PI * 3) * 10 - frac * 14;
        const rotZ = Math.sin(p * Math.PI * 2) * 3.2;
        const floatY = Math.sin(timeSec * 1.5) * 6.5;
        stageRef.current.style.transform = `translate3d(0, ${floatY.toFixed(1)}px, 0) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!reducedMotion) {
        const smooth = 1 - Math.exp(-dt * 7.5);
        currentProgress += (targetProgress - currentProgress) * smooth;
        applyVisuals(currentProgress, now / 1000);
        if (lastVisible && !document.hidden) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = 0;
        }
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (reducedMotion) {
        applyVisuals(0, 0);
        return;
      }
      if (lastVisible && rafId === 0) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScrollOrResize = () => {
      computeScrollState();
      if (reducedMotion) {
        applyVisuals(0, 0);
      } else {
        ensureLoop();
      }
    };

    const onVisibility = () => {
      if (!document.hidden) ensureLoop();
    };

    computeScrollState();
    currentProgress = targetProgress;
    applyVisuals(currentProgress, performance.now() / 1000);
    ensureLoop();

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reducedMotion]);

  const currentFrame = reducedMotion ? HAND_FRAMES[0] : (HAND_FRAMES[activeIndex] ?? HAND_FRAMES[0]);

  return (
    <aside
      aria-hidden="true"
      className={`pointer-events-none fixed top-1/2 right-1.5 z-0 -translate-y-1/2 select-none transition-all duration-500 ease-out sm:right-3 lg:right-5 xl:right-7 ${
        visible
          ? 'translate-x-0 opacity-45 sm:opacity-65 lg:opacity-95'
          : 'translate-x-6 opacity-0'
      }`}
    >
      <div className="flex flex-col items-center">
        {/* Perspective container for subtle rotateY / rotateZ + float */}
        <div
          style={{ perspective: 900 }}
          className="relative h-[168px] w-[104px] sm:h-[230px] sm:w-[144px] lg:h-[310px] lg:w-[194px] xl:h-[355px] xl:w-[222px]"
        >
          {/* Soft ambient rose halo behind the hand */}
          <div className="pointer-events-none absolute inset-x-2 top-6 bottom-6 rounded-full bg-[radial-gradient(circle,rgba(249,184,206,0.38)_0%,rgba(232,152,170,0.14)_50%,transparent_75%)] blur-xl" />

          <div
            ref={stageRef}
            className="relative h-full w-full will-change-transform"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {HAND_FRAMES.map((frame, idx) => (
              <img
                key={frame.src}
                ref={(el) => {
                  imgRefs.current[idx] = el;
                }}
                src={frame.src}
                alt=""
                decoding="async"
                loading={idx === 0 ? 'eager' : 'lazy'}
                style={{
                  opacity: idx === 0 ? 1 : 0,
                  filter:
                    'drop-shadow(0 16px 26px rgba(62, 24, 36, 0.24)) drop-shadow(0 4px 10px rgba(176, 103, 118, 0.18))',
                }}
                className="absolute inset-0 h-full w-full object-contain object-bottom"
              />
            ))}
          </div>
        </div>

        {/* Minimal elegant nail design caption below the hand */}
        <div className="mt-1.5 flex min-h-[26px] items-center justify-center sm:mt-2">
          <AnimatePresence mode="wait">
            <motion.span
              key={currentFrame.label}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.24 }}
              className="inline-flex max-w-[118px] items-center gap-1.5 truncate rounded-full border border-[#E898AA]/45 bg-[#FDF9F8]/88 px-2.5 py-1 text-[9px] font-medium tracking-wide text-[#3E1824] shadow-[0_8px_20px_-8px_rgba(62,24,36,0.28)] backdrop-blur-md sm:max-w-[168px] sm:px-3 sm:text-[10px] lg:max-w-[210px] lg:px-3.5 lg:text-[11px]"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF6A]" />
              <span className="truncate">{currentFrame.label}</span>
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </aside>
  );
}
