import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

type FingerId = 'pinky' | 'ring' | 'middle' | 'index' | 'thumb';

interface FingerConfig {
  id: FingerId;
  /** Unit vector from knuckle toward fingertip in 1000x1500 reference space */
  ux: number;
  uy: number;
  /** Nail centroid in 1000x1500 reference space (used as transformOrigin) */
  cx: number;
  cy: number;
  /** Subtle scale factor for foreshortened profile (thumb) */
  distScale: number;
  hasFrenchTip: boolean;
  hasGoldLine: boolean;
}

/**
 * Exact finger anatomy derived from public/assets/manicure-exploded/hand_base.png
 * and masks/nail-*.png (1000x1500 reference canvas).
 */
const FINGERS: readonly FingerConfig[] = [
  {
    id: 'pinky',
    ux: 0.1266,
    uy: 0.9919,
    cx: 149.8,
    cy: 743.7,
    distScale: 0.96,
    hasFrenchTip: true,
    hasGoldLine: true,
  },
  {
    id: 'ring',
    ux: 0.1202,
    uy: 0.9927,
    cx: 371.7,
    cy: 857.7,
    distScale: 1.0,
    hasFrenchTip: false,
    hasGoldLine: false,
  },
  {
    id: 'middle',
    ux: 0.0252,
    uy: 0.9997,
    cx: 566.3,
    cy: 931.9,
    distScale: 1.0,
    hasFrenchTip: true,
    hasGoldLine: true,
  },
  {
    id: 'index',
    ux: 0.0118,
    uy: 0.9999,
    cx: 793.5,
    cy: 857.3,
    distScale: 1.0,
    hasFrenchTip: true,
    hasGoldLine: true,
  },
  {
    id: 'thumb',
    ux: 0.2038,
    uy: 0.979,
    cx: 967.1,
    cy: 777.2,
    distScale: 0.84,
    hasFrenchTip: true,
    hasGoldLine: false,
  },
];

interface RingConfig {
  id: 'ring-ring' | 'ring-index';
  src: string;
  ux: number;
  uy: number;
  cx: number;
  cy: number;
  dist: number;
  rotation: number;
}

const RINGS: readonly RingConfig[] = [
  {
    id: 'ring-ring',
    src: 'assets/manicure-exploded/web/ring-ring.webp',
    ux: 0.1202,
    uy: 0.9927,
    cx: 323.1,
    cy: 237.6,
    dist: 230,
    rotation: -7.5,
  },
  {
    id: 'ring-index',
    src: 'assets/manicure-exploded/web/ring-index.webp',
    ux: 0.0118,
    uy: 0.9999,
    cx: 797.8,
    cy: 486.7,
    dist: 190,
    rotation: 6.5,
  },
];

interface LayerLabel {
  num: string;
  title: string;
  detail: string;
  revealAt: number;
}

const LAYER_LABELS: readonly LayerLabel[] = [
  {
    num: '01',
    title: 'Extensión / tip',
    detail: 'Estructura almendrada que define largo y proporción.',
    revealAt: 0.4,
  },
  {
    num: '02',
    title: 'Gel de construcción',
    detail: 'Ápice balanceado para resistencia ligera y duradera.',
    revealAt: 0.45,
  },
  {
    num: '03',
    title: 'Base nude rosada',
    detail: 'Tono lechoso uniforme con acabado limpio y natural.',
    revealAt: 0.5,
  },
  {
    num: '04',
    title: 'Punta francesa',
    detail: 'Sonrisa blanca trazada con precisión simétrica.',
    revealAt: 0.55,
  },
  {
    num: '05',
    title: 'Top coat de alto brillo',
    detail: 'Sellado cristalino con brillo espejo de larga duración.',
    revealAt: 0.6,
  },
  {
    num: '06',
    title: 'Detalles: flor 3D y filo dorado',
    detail: 'Relieve floral, balín dorado y líneas metálicas finas.',
    revealAt: 0.65,
  },
];

const ASSET_BASE = 'assets/manicure-exploded/web';

/** Convert displacement (in 1000x1500 px) along unit vector (ux, uy) to GSAP xPercent/yPercent */
function axisOffset(ux: number, uy: number, distPx: number) {
  return {
    xPercent: (ux * distPx) / 10,
    yPercent: (uy * distPx) / 15,
  };
}

function originPct(cx: number, cy: number) {
  return `${(cx / 10).toFixed(2)}% ${(cy / 15).toFixed(2)}%`;
}

// Reference distances along each finger axis (1000x1500 px)
const DETACH_DIST = 68;
const LAYER_DIST = {
  tip: 64,
  gel: 126,
  nude: 190,
  french: 250,
  topcoat: 306,
  flowerPetals: 326,
  goldLine: 342,
  flowerBead: 362,
} as const;

export function ManicureExploded() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const ringRefs = useRef<Record<string, HTMLImageElement | null>>({});
  const wholeNailRefs = useRef<Record<FingerId, HTMLImageElement | null>>({
    pinky: null,
    ring: null,
    middle: null,
    index: null,
    thumb: null,
  });
  const tipRefs = useRef<Record<FingerId, HTMLImageElement | null>>({
    pinky: null,
    ring: null,
    middle: null,
    index: null,
    thumb: null,
  });
  const gelRefs = useRef<Record<FingerId, HTMLImageElement | null>>({
    pinky: null,
    ring: null,
    middle: null,
    index: null,
    thumb: null,
  });
  const nudeRefs = useRef<Record<FingerId, HTMLImageElement | null>>({
    pinky: null,
    ring: null,
    middle: null,
    index: null,
    thumb: null,
  });
  const frenchRefs = useRef<Partial<Record<FingerId, HTMLImageElement | null>>>({});
  const topcoatRefs = useRef<Record<FingerId, HTMLImageElement | null>>({
    pinky: null,
    ring: null,
    middle: null,
    index: null,
    thumb: null,
  });
  const goldLineRefs = useRef<Partial<Record<FingerId, HTMLImageElement | null>>>({});
  const flowerPetalsRef = useRef<HTMLImageElement | null>(null);
  const flowerBeadRef = useRef<HTMLImageElement | null>(null);

  const desktopLabelRefs = useRef<(HTMLLIElement | null)[]>([]);
  const mobileLabelRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    if (!section || !pinEl) return;

    const ctx = gsap.context(() => {
      const ringFinger = FINGERS[1];

      // Reduced motion: static exploded state without pinning, all labels visible
      if (reducedMotion) {
        if (stageRef.current) gsap.set(stageRef.current, { scale: 0.74, yPercent: -13 });
        RINGS.forEach((r) => {
          const el = ringRefs.current[r.id];
          if (!el) return;
          gsap.set(el, {
            ...axisOffset(r.ux, r.uy, r.dist),
            rotation: r.rotation,
            scale: 1.09,
            opacity: 1,
          });
        });

        FINGERS.forEach((f) => {
          const fs = f.distScale;
          const whole = wholeNailRefs.current[f.id];
          if (whole) gsap.set(whole, { opacity: 0 });

          const tip = tipRefs.current[f.id];
          if (tip) {
            gsap.set(tip, {
              ...axisOffset(f.ux, f.uy, LAYER_DIST.tip * fs),
              scale: 1,
              opacity: 1,
            });
          }

          const gel = gelRefs.current[f.id];
          if (gel) {
            gsap.set(gel, {
              ...axisOffset(f.ux, f.uy, LAYER_DIST.gel * fs),
              scale: 1.018,
              opacity: 1,
            });
          }

          const nude = nudeRefs.current[f.id];
          if (nude) {
            gsap.set(nude, {
              ...axisOffset(f.ux, f.uy, LAYER_DIST.nude * fs),
              scale: 1.036,
              opacity: 1,
            });
          }

          const french = frenchRefs.current[f.id];
          if (french) {
            gsap.set(french, {
              ...axisOffset(f.ux, f.uy, LAYER_DIST.french * fs),
              scale: 1.054,
              opacity: 1,
            });
          }

          const topcoat = topcoatRefs.current[f.id];
          if (topcoat) {
            gsap.set(topcoat, {
              ...axisOffset(f.ux, f.uy, LAYER_DIST.topcoat * fs),
              scale: 1.072,
              opacity: 1,
            });
          }

          const goldLine = goldLineRefs.current[f.id];
          if (goldLine) {
            gsap.set(goldLine, {
              ...axisOffset(f.ux, f.uy, LAYER_DIST.goldLine * fs),
              scale: 1.09,
              opacity: 1,
            });
          }
        });

        if (flowerPetalsRef.current) {
          gsap.set(flowerPetalsRef.current, {
            ...axisOffset(ringFinger.ux, ringFinger.uy, LAYER_DIST.flowerPetals),
            scale: 1.09,
            opacity: 1,
          });
        }
        if (flowerBeadRef.current) {
          gsap.set(flowerBeadRef.current, {
            ...axisOffset(ringFinger.ux, ringFinger.uy, LAYER_DIST.flowerBead),
            scale: 1.14,
            opacity: 1,
          });
        }

        [...desktopLabelRefs.current, ...mobileLabelRefs.current].forEach((el) => {
          if (el) gsap.set(el, { opacity: 1, y: 0, x: 0 });
        });
        return;
      }

      // Initial assembled state (pixel-identical to original.png)
      RINGS.forEach((r) => {
        const el = ringRefs.current[r.id];
        if (el) gsap.set(el, { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, opacity: 1 });
      });

      const allSubLayers: HTMLElement[] = [];
      FINGERS.forEach((f) => {
        const whole = wholeNailRefs.current[f.id];
        if (whole) gsap.set(whole, { xPercent: 0, yPercent: 0, scale: 1, opacity: 1 });

        const parts = [
          tipRefs.current[f.id],
          gelRefs.current[f.id],
          nudeRefs.current[f.id],
          frenchRefs.current[f.id],
          topcoatRefs.current[f.id],
          goldLineRefs.current[f.id],
        ];
        parts.forEach((el) => {
          if (el) {
            allSubLayers.push(el);
            gsap.set(el, { xPercent: 0, yPercent: 0, scale: 1, opacity: 0 });
          }
        });
      });

      if (flowerPetalsRef.current) {
        allSubLayers.push(flowerPetalsRef.current);
        gsap.set(flowerPetalsRef.current, { xPercent: 0, yPercent: 0, scale: 1, opacity: 0 });
      }
      if (flowerBeadRef.current) {
        allSubLayers.push(flowerBeadRef.current);
        gsap.set(flowerBeadRef.current, { xPercent: 0, yPercent: 0, scale: 1, opacity: 0 });
      }

      desktopLabelRefs.current.forEach((el) => {
        if (el) gsap.set(el, { opacity: 0.32, x: 10 });
      });
      mobileLabelRefs.current.forEach((el) => {
        if (el) gsap.set(el, { opacity: 0.34, y: 6 });
      });

      // Master pinned timeline (normalized 0..1)
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: '+=270%',
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // a) 0.00 -> 0.05: hold pristine assembled manicure
      tl.to({}, { duration: 0.05 }, 0);

      // b) 0.05 -> 0.22: the 2 rings slide outward along their finger axis
      RINGS.forEach((r, idx) => {
        const el = ringRefs.current[r.id];
        if (!el) return;
        tl.to(
          el,
          {
            ...axisOffset(r.ux, r.uy, r.dist),
            rotation: r.rotation,
            scale: 1.09,
            duration: 0.16,
            ease: 'power2.out',
          },
          0.05 + idx * 0.015
        );
      });

      // El escenario se reduce y sube para que toda la explosión quepa en pantalla
      if (stageRef.current) {
        tl.to(stageRef.current, { scale: 0.74, yPercent: -13, duration: 0.3, ease: 'power2.inOut' }, 0.12);
        tl.to(stageRef.current, { scale: 1, yPercent: 0, duration: 0.15, ease: 'power2.inOut' }, 0.85);
      }

      // c) 0.22 -> 0.38: all 5 nails detach from the fingers along their own axis
      FINGERS.forEach((f, idx) => {
        const fs = f.distScale;
        const detach = axisOffset(f.ux, f.uy, DETACH_DIST * fs);
        const startT = 0.22 + idx * 0.008;

        const whole = wholeNailRefs.current[f.id];
        if (whole) {
          tl.to(
            whole,
            {
              ...detach,
              scale: 1.01,
              duration: 0.14,
              ease: 'power2.out',
            },
            startT
          );
        }

        // Move hidden construction layers in lockstep while invisible so reveal has zero jump
        const followers = [
          tipRefs.current[f.id],
          gelRefs.current[f.id],
          nudeRefs.current[f.id],
          frenchRefs.current[f.id],
          topcoatRefs.current[f.id],
          goldLineRefs.current[f.id],
        ].filter((el): el is HTMLImageElement => Boolean(el));

        if (followers.length > 0) {
          tl.to(
            followers,
            {
              ...detach,
              scale: 1.01,
              duration: 0.14,
              ease: 'power2.out',
            },
            startT
          );
        }

        if (f.id === 'ring') {
          const ringDecos = [flowerPetalsRef.current, flowerBeadRef.current].filter(
            (el): el is HTMLImageElement => Boolean(el)
          );
          if (ringDecos.length > 0) {
            tl.to(
              ringDecos,
              {
                ...detach,
                scale: 1.01,
                duration: 0.14,
                ease: 'power2.out',
              },
              startT
            );
          }
        }
      });

      // d) 0.38 -> 0.72: crossfade composite nails into construction layers & fan out in order
      const allWholeNails = FINGERS.map((f) => wholeNailRefs.current[f.id]).filter(
        (el): el is HTMLImageElement => Boolean(el)
      );

      tl.to(allWholeNails, { opacity: 0, duration: 0.06, ease: 'power1.out' }, 0.39);
      tl.to(allSubLayers, { opacity: 1, duration: 0.055, ease: 'power1.in' }, 0.38);

      FINGERS.forEach((f) => {
        const fs = f.distScale;

        const tip = tipRefs.current[f.id];
        if (tip) {
          tl.to(
            tip,
            {
              ...axisOffset(f.ux, f.uy, LAYER_DIST.tip * fs),
              scale: 1.0,
              duration: 0.1,
            },
            0.4
          );
        }

        const gel = gelRefs.current[f.id];
        if (gel) {
          tl.to(
            gel,
            {
              ...axisOffset(f.ux, f.uy, LAYER_DIST.gel * fs),
              scale: 1.018,
              duration: 0.12,
            },
            0.43
          );
        }

        const nude = nudeRefs.current[f.id];
        if (nude) {
          tl.to(
            nude,
            {
              ...axisOffset(f.ux, f.uy, LAYER_DIST.nude * fs),
              scale: 1.036,
              duration: 0.13,
            },
            0.46
          );
        }

        const french = frenchRefs.current[f.id];
        if (french) {
          tl.to(
            french,
            {
              ...axisOffset(f.ux, f.uy, LAYER_DIST.french * fs),
              scale: 1.054,
              duration: 0.13,
            },
            0.5
          );
        }

        const topcoat = topcoatRefs.current[f.id];
        if (topcoat) {
          tl.to(
            topcoat,
            {
              ...axisOffset(f.ux, f.uy, LAYER_DIST.topcoat * fs),
              scale: 1.072,
              duration: 0.13,
            },
            0.54
          );
        }

        const goldLine = goldLineRefs.current[f.id];
        if (goldLine) {
          tl.to(
            goldLine,
            {
              ...axisOffset(f.ux, f.uy, LAYER_DIST.goldLine * fs),
              scale: 1.09,
              duration: 0.13,
              ease: 'power2.out',
            },
            0.58
          );
        }
      });

      if (flowerPetalsRef.current) {
        tl.to(
          flowerPetalsRef.current,
          {
            ...axisOffset(ringFinger.ux, ringFinger.uy, LAYER_DIST.flowerPetals),
            scale: 1.09,
            duration: 0.13,
            ease: 'power2.out',
          },
          0.58
        );
      }

      if (flowerBeadRef.current) {
        tl.to(
          flowerBeadRef.current,
          {
            ...axisOffset(ringFinger.ux, ringFinger.uy, LAYER_DIST.flowerBead),
            scale: 1.14,
            duration: 0.13,
            ease: 'power2.out',
          },
          0.6
        );
      }

      // Synchronized label reveals
      LAYER_LABELS.forEach((lbl, idx) => {
        const dEl = desktopLabelRefs.current[idx];
        const mEl = mobileLabelRefs.current[idx];
        if (dEl) {
          tl.to(dEl, { opacity: 1, x: 0, duration: 0.06, ease: 'power2.out' }, lbl.revealAt);
        }
        if (mEl) {
          tl.to(mEl, { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' }, lbl.revealAt);
        }
      });

      // e1) 0.72 -> 0.85: hold exploded view
      tl.to({}, { duration: 0.13 }, 0.72);

      // e2) 0.85 -> 1.00: smooth re-assembly back to intact manicure
      FINGERS.forEach((f) => {
        const fs = f.distScale;
        const detach = axisOffset(f.ux, f.uy, DETACH_DIST * fs);

        const parts = [
          tipRefs.current[f.id],
          gelRefs.current[f.id],
          nudeRefs.current[f.id],
          frenchRefs.current[f.id],
          topcoatRefs.current[f.id],
          goldLineRefs.current[f.id],
        ].filter((el): el is HTMLImageElement => Boolean(el));

        if (parts.length > 0) {
          tl.to(
            parts,
            {
              ...detach,
              scale: 1.01,
              duration: 0.085,
              ease: 'power2.inOut',
            },
            0.85
          );
        }

        if (f.id === 'ring') {
          const ringDecos = [flowerPetalsRef.current, flowerBeadRef.current].filter(
            (el): el is HTMLImageElement => Boolean(el)
          );
          if (ringDecos.length > 0) {
            tl.to(
              ringDecos,
              {
                ...detach,
                scale: 1.01,
                duration: 0.085,
                ease: 'power2.inOut',
              },
              0.85
            );
          }
        }
      });

      // Crossfade back to composite original nails as layers merge
      tl.to(allWholeNails, { opacity: 1, duration: 0.04, ease: 'power1.in' }, 0.915);
      tl.to(allSubLayers, { opacity: 0, duration: 0.04, ease: 'power1.out' }, 0.925);

      // Return nails and rings cleanly to (0, 0)
      tl.to(
        allWholeNails,
        {
          xPercent: 0,
          yPercent: 0,
          scale: 1,
          duration: 0.065,
          ease: 'power2.inOut',
        },
        0.935
      );

      RINGS.forEach((r) => {
        const el = ringRefs.current[r.id];
        if (!el) return;
        tl.to(
          el,
          {
            xPercent: 0,
            yPercent: 0,
            rotation: 0,
            scale: 1,
            duration: 0.095,
            ease: 'power2.inOut',
          },
          0.905
        );
      });

      // Gently dim labels back as manicure re-assembles
      desktopLabelRefs.current.forEach((el) => {
        if (el) tl.to(el, { opacity: 0.42, x: 4, duration: 0.09 }, 0.9);
      });
      mobileLabelRefs.current.forEach((el) => {
        if (el) tl.to(el, { opacity: 0.42, y: 2, duration: 0.09 }, 0.9);
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const ringFinger = FINGERS[1];

  return (
    <section
      id="anatomia"
      ref={sectionRef}
      aria-labelledby="anatomia-heading"
      className="relative overflow-x-clip bg-gradient-to-b from-[#FDF9F8] via-[#FDE4EA]/55 to-[#FDF9F8]"
    >
      {/* Ambient soft studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_45%,rgba(249,184,206,0.28)_0%,transparent_52%),radial-gradient(circle_at_22%_30%,rgba(212,175,106,0.12)_0%,transparent_46%)]"
      />

      <div
        ref={pinRef}
        className={`relative mx-auto flex w-full max-w-7xl flex-col justify-center px-4 sm:px-8 ${
          reducedMotion
            ? 'py-20 sm:py-28'
            : 'min-h-[100svh] pt-[4.5rem] pb-4 sm:pt-24 sm:pb-8 lg:h-[100svh] lg:py-10'
        }`}
      >
        <div className="grid w-full items-center gap-4 md:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column (Desktop): Heading + 6 Synchronized Labels */}
          <div className="order-1 flex flex-col lg:col-span-5">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E898AA]/40 bg-[#FDF9F8]/90 px-3.5 py-1 text-[10px] font-semibold tracking-[0.24em] text-[#B06776] uppercase shadow-xs sm:text-xs">
                <Sparkles className="h-3 w-3 text-[#D4AF6A]" />
                Precisión capa a capa
              </span>

              <h2
                id="anatomia-heading"
                className="mt-2 font-[family-name:var(--font-display)] text-3xl leading-[1.08] font-semibold tracking-tight text-[#3E1824] sm:text-5xl"
              >
                Anatomía de tu{' '}
                <span className="font-[family-name:var(--font-script)] text-4xl font-normal text-[#B06776] sm:text-6xl">
                  manicura
                </span>
              </h2>

              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#6B3A48] sm:mt-3 sm:text-sm lg:mx-0 lg:text-[15px]">
                Cada set se construye capa por capa: desde la estructura que da soporte hasta el
                brillo espejo y los detalles aplicados a mano.
              </p>
            </div>

            {/* Desktop Synchronized Layer Labels */}
            <ol className="mt-6 hidden space-y-2.5 lg:block" aria-label="Capas de la manicura">
              {LAYER_LABELS.map((item, idx) => (
                <li
                  key={item.num}
                  ref={(el) => {
                    desktopLabelRefs.current[idx] = el;
                  }}
                  className="will-change-[transform,opacity] flex items-start gap-3.5 rounded-2xl border border-[#E898AA]/35 bg-[#FDF9F8]/88 px-4 py-3 shadow-[0_10px_28px_-18px_rgba(176,103,118,0.45)] backdrop-blur-md"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/60 bg-[#FDE4EA]/75 font-[family-name:var(--font-display)] text-[11px] font-semibold text-[#B06776]">
                    {item.num}
                  </span>
                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-display)] text-[17px] leading-snug font-semibold text-[#3E1824]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[#6B3A48]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Center/Right Column: Exact 2:3 Layered Hand Stage */}
          <div className="order-2 flex flex-col items-center justify-center lg:col-span-7">
            <div className="relative flex w-full items-center justify-center px-3 sm:px-6">
              {/* Soft blush halo behind hand */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[74%] w-[68%] rounded-full bg-[radial-gradient(circle,rgba(253,228,234,0.92)_0%,rgba(232,152,170,0.18)_55%,transparent_76%)] blur-2xl"
              />

              {/* Exact 2:3 container matching 1000x1500 pixel coordinate space */}
              <div
                ref={stageRef}
                className="relative aspect-[2/3] h-[44svh] max-h-[380px] max-w-[82vw] overflow-visible select-none sm:h-[58svh] sm:max-h-[540px] lg:h-[78svh] lg:max-h-[760px]"
                role="img"
                aria-label="Despiece de las capas de una manicura almendrada con punta francesa, flor en relieve y filo dorado"
              >
                {/* 1. Clean natural hand base */}
                <img
                  src={`${ASSET_BASE}/hand-base.webp`}
                  alt=""
                  draggable={false}
                  decoding="async"
                  style={{
                    filter: 'drop-shadow(0 18px 28px rgba(62, 24, 36, 0.14))',
                  }}
                  className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-contain"
                />

                {/* 2. The 2 rings (detach along their own finger axes) */}
                {RINGS.map((ring) => (
                  <img
                    key={ring.id}
                    ref={(el) => {
                      ringRefs.current[ring.id] = el;
                    }}
                    src={ring.src}
                    alt=""
                    draggable={false}
                    decoding="async"
                    style={{
                      transformOrigin: originPct(ring.cx, ring.cy),
                      filter: 'drop-shadow(0 10px 14px rgba(62, 24, 36, 0.22))',
                    }}
                    className="pointer-events-none absolute inset-0 z-[24] h-full w-full object-contain will-change-[transform,opacity]"
                  />
                ))}

                {/* 3. Composite original nails (100% pixel match at start & re-assembly) */}
                {FINGERS.map((f) => (
                  <img
                    key={`whole-${f.id}`}
                    ref={(el) => {
                      wholeNailRefs.current[f.id] = el;
                    }}
                    src={`${ASSET_BASE}/nail-${f.id}.webp`}
                    alt=""
                    draggable={false}
                    decoding="async"
                    style={{
                      transformOrigin: originPct(f.cx, f.cy),
                    }}
                    className="pointer-events-none absolute inset-0 z-[20] h-full w-full object-contain will-change-[transform,opacity]"
                  />
                ))}

                {/* 4. Per-nail construction layers in exact build order */}
                {FINGERS.map((f) => {
                  const origin = originPct(f.cx, f.cy);
                  return (
                    <Fragment key={`layers-${f.id}`}>
                      {/* Layer 1: Extension / tip */}
                      <img
                        ref={(el) => {
                          tipRefs.current[f.id] = el;
                        }}
                        src={`${ASSET_BASE}/layer-tip-${f.id}.webp`}
                        alt=""
                        draggable={false}
                        decoding="async"
                        style={{
                          transformOrigin: origin,
                          filter: 'drop-shadow(0 6px 10px rgba(62, 24, 36, 0.14))',
                        }}
                        className="pointer-events-none absolute inset-0 z-[10] h-full w-full object-contain will-change-[transform,opacity]"
                      />

                      {/* Layer 2: Builder gel */}
                      <img
                        ref={(el) => {
                          gelRefs.current[f.id] = el;
                        }}
                        src={`${ASSET_BASE}/layer-gel-${f.id}.webp`}
                        alt=""
                        draggable={false}
                        decoding="async"
                        style={{
                          transformOrigin: origin,
                          filter: 'drop-shadow(0 8px 12px rgba(62, 24, 36, 0.16))',
                        }}
                        className="pointer-events-none absolute inset-0 z-[12] h-full w-full object-contain will-change-[transform,opacity]"
                      />

                      {/* Layer 3: Rosy nude base */}
                      <img
                        ref={(el) => {
                          nudeRefs.current[f.id] = el;
                        }}
                        src={`${ASSET_BASE}/layer-nude-base-${f.id}.webp`}
                        alt=""
                        draggable={false}
                        decoding="async"
                        style={{
                          transformOrigin: origin,
                          filter: 'drop-shadow(0 10px 14px rgba(62, 24, 36, 0.18))',
                        }}
                        className="pointer-events-none absolute inset-0 z-[14] h-full w-full object-contain will-change-[transform,opacity]"
                      />

                      {/* Layer 4: French white tip (pinky, middle, index, thumb) */}
                      {f.hasFrenchTip && (
                        <img
                          ref={(el) => {
                            frenchRefs.current[f.id] = el;
                          }}
                          src={`${ASSET_BASE}/layer-french-tip-${f.id}.webp`}
                          alt=""
                          draggable={false}
                          decoding="async"
                          style={{
                            transformOrigin: origin,
                            filter: 'drop-shadow(0 10px 14px rgba(62, 24, 36, 0.17))',
                          }}
                          className="pointer-events-none absolute inset-0 z-[16] h-full w-full object-contain will-change-[transform,opacity]"
                        />
                      )}

                      {/* Layer 5: High-gloss top coat */}
                      <img
                        ref={(el) => {
                          topcoatRefs.current[f.id] = el;
                        }}
                        src={`${ASSET_BASE}/layer-topcoat-${f.id}.webp`}
                        alt=""
                        draggable={false}
                        decoding="async"
                        style={{
                          transformOrigin: origin,
                          filter: 'drop-shadow(0 12px 16px rgba(176, 103, 118, 0.22))',
                        }}
                        className="pointer-events-none absolute inset-0 z-[18] h-full w-full object-contain will-change-[transform,opacity]"
                      />

                      {/* Layer 6a: Gold French accent lines (pinky, middle, index) */}
                      {f.hasGoldLine && (
                        <img
                          ref={(el) => {
                            goldLineRefs.current[f.id] = el;
                          }}
                          src={`${ASSET_BASE}/deco-gold-line-${f.id}.webp`}
                          alt=""
                          draggable={false}
                          decoding="async"
                          style={{
                            transformOrigin: origin,
                            filter: 'drop-shadow(0 12px 16px rgba(62, 24, 36, 0.24))',
                          }}
                          className="pointer-events-none absolute inset-0 z-[22] h-full w-full object-contain will-change-[transform,opacity]"
                        />
                      )}
                    </Fragment>
                  );
                })}

                {/* Layer 6b: 3D white flower petals (ring finger) */}
                <img
                  ref={flowerPetalsRef}
                  src={`${ASSET_BASE}/deco-flower-petals.webp`}
                  alt=""
                  draggable={false}
                  decoding="async"
                  style={{
                    transformOrigin: originPct(ringFinger.cx, ringFinger.cy),
                    filter: 'drop-shadow(0 12px 16px rgba(62, 24, 36, 0.22))',
                  }}
                  className="pointer-events-none absolute inset-0 z-[21] h-full w-full object-contain will-change-[transform,opacity]"
                />

                {/* Layer 6c: Gold flower center bead (ring finger) */}
                <img
                  ref={flowerBeadRef}
                  src={`${ASSET_BASE}/deco-flower-bead.webp`}
                  alt=""
                  draggable={false}
                  decoding="async"
                  style={{
                    transformOrigin: originPct(312.9, 875.5),
                    filter: 'drop-shadow(0 10px 12px rgba(62, 24, 36, 0.28))',
                  }}
                  className="pointer-events-none absolute inset-0 z-[23] h-full w-full object-contain will-change-[transform,opacity]"
                />
              </div>
            </div>

            {/* Mobile/Tablet Synchronized Labels (clean 2-col grid below the hand) */}
            <ol
              className="mt-3 grid w-full max-w-md grid-cols-2 gap-1.5 sm:mt-4 sm:gap-2 lg:hidden"
              aria-label="Capas de la manicura"
            >
              {LAYER_LABELS.map((item, idx) => (
                <li
                  key={`m-${item.num}`}
                  ref={(el) => {
                    mobileLabelRefs.current[idx] = el;
                  }}
                  className="will-change-[transform,opacity] flex items-center gap-2 rounded-xl border border-[#E898AA]/35 bg-[#FDF9F8]/92 px-2.5 py-1.5 shadow-xs backdrop-blur-md sm:px-3 sm:py-2"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/65 bg-[#FDE4EA]/80 font-[family-name:var(--font-display)] text-[10px] font-semibold text-[#B06776]">
                    {item.num}
                  </span>
                  <span className="text-[11px] leading-tight font-medium text-[#3E1824] sm:text-xs">
                    {item.title}
                  </span>
                </li>
              ))}
            </ol>

            {/* Subtle illustrative footnote */}
            <p className="mt-2.5 text-center text-[11px] tracking-[0.14em] text-[#8A5665]/80 uppercase sm:mt-3">
              Imagen ilustrativa
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
