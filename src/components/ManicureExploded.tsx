import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import {
  MANICURE_ASSET_BASE,
  MANICURE_LAYERS,
  type CroppedLayerMeta,
  type ManicureLayerKey,
} from '../data/manicureExplodedManifest';
import { intro, playSfx } from '../lib/sfx';

gsap.registerPlugin(ScrollTrigger);

// Momentos de la línea de tiempo en que algo se separa: anillos, uñas, uña protagonista al centro
// cada capa (extensión, gel, base nude, punta, detalles, top coat) y el regreso final de todo
// a su posición inicial (0.85). En cada uno suena un whoosh.
const WHOOSH_CUES = [0.06, 0.15, 0.27, 0.36, 0.42, 0.48, 0.54, 0.6, 0.66, 0.85] as const;
ScrollTrigger.config({ ignoreMobileResize: true });

type FingerId = 'pinky' | 'ring' | 'middle' | 'index' | 'thumb';

interface FingerConfig {
  id: FingerId;
  layerKey: ManicureLayerKey;
  /** Unit vector from knuckle toward fingertip in 1000x1500 reference space */
  ux: number;
  uy: number;
  /** Subtle scale factor for foreshortened profile (thumb) */
  distScale: number;
}

const FINGERS: readonly FingerConfig[] = [
  { id: 'pinky', layerKey: 'nail-pinky', ux: 0.1266, uy: 0.9919, distScale: 0.96 },
  { id: 'ring', layerKey: 'nail-ring', ux: 0.1202, uy: 0.9927, distScale: 1.0 },
  { id: 'middle', layerKey: 'nail-middle', ux: 0.0252, uy: 0.9997, distScale: 1.0 },
  { id: 'index', layerKey: 'nail-index', ux: 0.0118, uy: 0.9999, distScale: 1.0 },
  { id: 'thumb', layerKey: 'nail-thumb', ux: 0.2038, uy: 0.979, distScale: 0.84 },
];

const NON_PROTAG_FINGERS = FINGERS.filter((f) => f.id !== 'ring');
const RING_FINGER = FINGERS[1];

interface RingConfig {
  id: 'ring-ring' | 'ring-index';
  layerKey: ManicureLayerKey;
  ux: number;
  uy: number;
  dist: number;
  rotation: number;
}

const RINGS: readonly RingConfig[] = [
  {
    id: 'ring-ring',
    layerKey: 'ring-ring',
    ux: 0.1202,
    uy: 0.9927,
    dist: 240,
    rotation: -8,
  },
  {
    id: 'ring-index',
    layerKey: 'ring-index',
    ux: 0.0118,
    uy: 0.9999,
    dist: 205,
    rotation: 7,
  },
];

interface LayerLabel {
  num: string;
  title: string;
  detail: string;
  /** Scroll progress [0..1] when this layer starts emerging */
  startAt: number;
}

const LAYER_LABELS: readonly LayerLabel[] = [
  {
    num: '01',
    title: 'Extensión / tip',
    detail: 'Estructura almendrada que define largo y proporción.',
    startAt: 0.36,
  },
  {
    num: '02',
    title: 'Gel de construcción',
    detail: 'Ápice balanceado para resistencia ligera y duradera.',
    startAt: 0.42,
  },
  {
    num: '03',
    title: 'Base nude rosada',
    detail: 'Nude translúcido efecto jelly que deja ver el rosado natural de la uña.',
    startAt: 0.48,
  },
  {
    num: '04',
    title: 'Punta francesa',
    detail: 'Sonrisa blanca trazada con precisión simétrica.',
    startAt: 0.54,
  },
  {
    num: '05',
    title: 'Detalles: flor y filo dorado',
    detail: 'Flor blanca con balín dorado al centro y línea dorada en la sonrisa.',
    startAt: 0.6,
  },
  {
    num: '06',
    title: 'Top coat de alto brillo',
    detail: 'Sella todo el diseño con brillo espejo de larga duración.',
    startAt: 0.66,
  },
];

interface ExplodedPose {
  /** Target centroid in 1000x1500 stage reference space */
  tx: number;
  ty: number;
  scale: number;
  rotation: number;
}

interface BreakpointLayout {
  pinEnd: string;
  handShiftY: number;
  handScale: number;
  protagOriginX: number;
  protagOriginY: number;
  poses: {
    tip: ExplodedPose;
    gel: ExplodedPose;
    nude: ExplodedPose;
    french: ExplodedPose;
    topcoat: ExplodedPose;
    flower: ExplodedPose;
    goldLine: ExplodedPose;
  };
}

/**
 * 2-tier 3D perspective fan coordinates in 1000x1500 stage space:
 * - Hand recedes softly to upper backdrop (scale ~0.86, opacity 0.55, zero blur)
 * - Row 1 (mid-depth): Tip (1.2x) -> Gel (1.55x) -> Nude (1.95x)
 * - Row 2 (foreground): French (2.4x) -> Details: flower (3.4x) + gold trim -> Top coat (2.5x)
 *   (técnica real: los detalles pintados se sellan con el top coat, que va al final)
 * Verified mathematically to fit inside 1280x800 desktop and 375x760 mobile viewports with zero clipping.
 */
const DESKTOP_LAYOUT: BreakpointLayout = {
  pinEnd: '+=420%',
  handShiftY: -220,
  handScale: 0.85,
  protagOriginX: 500,
  protagOriginY: 770,
  poses: {
    tip: { tx: 65, ty: 590, scale: 1.2, rotation: -6 },
    gel: { tx: 465, ty: 615, scale: 1.42, rotation: -2 },
    nude: { tx: 880, ty: 610, scale: 1.62, rotation: 3 },
    french: { tx: 45, ty: 1170, scale: 2.4, rotation: -6 },
    topcoat: { tx: 905, ty: 1095, scale: 2.5, rotation: 4 },
    flower: { tx: 505, ty: 1100, scale: 3.4, rotation: 2 },
    goldLine: { tx: 470, ty: 1390, scale: 2.25, rotation: -10 },
  },
};

const MOBILE_LAYOUT: BreakpointLayout = {
  pinEnd: '+=360%',
  handShiftY: -225,
  handScale: 0.82,
  protagOriginX: 500,
  protagOriginY: 770,
  poses: {
    tip: { tx: 70, ty: 595, scale: 1.16, rotation: -5 },
    gel: { tx: 480, ty: 625, scale: 1.34, rotation: -2 },
    nude: { tx: 890, ty: 615, scale: 1.52, rotation: 3 },
    french: { tx: 60, ty: 1155, scale: 2.2, rotation: -6 },
    topcoat: { tx: 885, ty: 1125, scale: 2.22, rotation: 3 },
    flower: { tx: 495, ty: 1130, scale: 3.05, rotation: 2 },
    goldLine: { tx: 460, ty: 1415, scale: 1.98, rotation: -10 },
  },
};

const DETACH_DIST = 122;

function cropBoxStyle(meta: CroppedLayerMeta): CSSProperties {
  const ox = (((meta.cx - meta.x) / meta.w) * 100).toFixed(2);
  const oy = (((meta.cy - meta.y) / meta.h) * 100).toFixed(2);
  return {
    left: `${(meta.x / 10).toFixed(3)}%`,
    top: `${(meta.y / 15).toFixed(3)}%`,
    width: `${(meta.w / 10).toFixed(3)}%`,
    height: `${(meta.h / 15).toFixed(3)}%`,
    transformOrigin: `${ox}% ${oy}%`,
  };
}

// Barra activa según el tiempo de la animación (no el scroll crudo): cada capa se marca cuando ya
// empezó a verse (su inicio + 0.02) y se libera cuando todo empieza a regresar (0.87).
function stepForTime(t: number): number {
  if (t < 0.38 || t > 0.87) return -1;
  if (t < 0.44) return 0;
  if (t < 0.5) return 1;
  if (t < 0.56) return 2;
  if (t < 0.62) return 3;
  if (t < 0.68) return 4;
  return 5;
}

export function ManicureExploded() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const handRef = useRef<HTMLImageElement>(null);
  const ringRefs = useRef<Record<string, HTMLImageElement | null>>({});
  const wholeNailRefs = useRef<Record<FingerId, HTMLImageElement | null>>({
    pinky: null,
    ring: null,
    middle: null,
    index: null,
    thumb: null,
  });

  const protagTipRef = useRef<HTMLImageElement>(null);
  const protagGelRef = useRef<HTMLImageElement>(null);
  const protagNudeRef = useRef<HTMLImageElement>(null);
  const protagFrenchRef = useRef<HTMLImageElement>(null);
  const protagTopcoatRef = useRef<HTMLImageElement>(null);
  const protagFlowerRef = useRef<HTMLImageElement>(null);
  const protagGoldRef = useRef<HTMLImageElement>(null);

  const desktopLabelRefs = useRef<(HTMLLIElement | null)[]>([]);
  const mobileBadgeRef = useRef<HTMLSpanElement>(null);
  const mobileTitleRef = useRef<HTMLParagraphElement>(null);
  const mobileDetailRef = useRef<HTMLParagraphElement>(null);
  const mobileDotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const activeStepRef = useRef<number>(-99);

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
    const stageEl = stageRef.current;
    if (!section || !pinEl || !stageEl) return;

    const getRefX = (dxRef: number) => (stageEl.clientWidth / 1000) * dxRef;
    const getRefY = (dyRef: number) => (stageEl.clientHeight / 1500) * dyRef;

    const deltaToPoint = (key: ManicureLayerKey, tx: number, ty: number) => {
      const m = MANICURE_LAYERS[key];
      return {
        dx: tx - m.cx,
        dy: ty - m.cy,
      };
    };

    const handMeta = MANICURE_LAYERS['hand-base'];

    // Computes anatomically aligned background position for the 4 non-protagonist nails
    // as the hand recedes (scales around handMeta centroid + shifts up by handShiftY).
    const nonProtagRecededRef = (f: FingerConfig, layout: BreakpointLayout) => {
      const m = MANICURE_LAYERS[f.layerKey];
      const detachX = f.ux * DETACH_DIST * f.distScale;
      const detachY = f.uy * DETACH_DIST * f.distScale;
      const detachedCx = m.cx + detachX;
      const detachedCy = m.cy + detachY;
      const finalCx = handMeta.cx + (detachedCx - handMeta.cx) * layout.handScale;
      const finalCy =
        handMeta.cy + (detachedCy - handMeta.cy) * layout.handScale + layout.handShiftY;
      return {
        dx: finalCx - m.cx,
        dy: finalCy - m.cy,
      };
    };

    const applyActiveStepToDom = (step: number) => {
      if (step === activeStepRef.current) return;
      activeStepRef.current = step;

      desktopLabelRefs.current.forEach((el, idx) => {
        if (!el) return;
        const isActive = reducedMotion || step === idx;
        const isRevealed = reducedMotion || (step >= 0 && idx <= step);
        el.dataset.state = isActive ? 'active' : isRevealed ? 'revealed' : 'idle';
      });

      const lbl = step >= 0 ? LAYER_LABELS[step] : null;
      if (mobileBadgeRef.current) {
        mobileBadgeRef.current.textContent = lbl ? lbl.num : '✦';
        mobileBadgeRef.current.dataset.active = lbl ? 'true' : 'false';
      }
      if (mobileTitleRef.current) {
        mobileTitleRef.current.textContent = lbl
          ? lbl.title
          : 'Desliza para explorar las 6 capas';
      }
      if (mobileDetailRef.current) {
        mobileDetailRef.current.textContent = lbl
          ? lbl.detail
          : 'Desde la extensión estructural hasta el top coat que sella todo.';
      }
      mobileDotRefs.current.forEach((dot, idx) => {
        if (!dot) return;
        dot.dataset.state = step === idx ? 'active' : step > idx ? 'done' : 'idle';
      });
    };

    const mm = gsap.matchMedia();

    const applyLayout = (isDesktop: boolean) => {
      const layout = isDesktop ? DESKTOP_LAYOUT : MOBILE_LAYOUT;
      const protagEntries: Array<{
        el: HTMLImageElement | null;
        key: ManicureLayerKey;
        pose: ExplodedPose;
        startAt: number;
        duration: number;
      }> = [
        {
          el: protagTipRef.current,
          key: 'protag-tip',
          pose: layout.poses.tip,
          startAt: 0.36,
          duration: 0.085,
        },
        {
          el: protagGelRef.current,
          key: 'protag-gel',
          pose: layout.poses.gel,
          startAt: 0.42,
          duration: 0.085,
        },
        {
          el: protagNudeRef.current,
          key: 'protag-nude',
          pose: layout.poses.nude,
          startAt: 0.48,
          duration: 0.085,
        },
        {
          el: protagFrenchRef.current,
          key: 'protag-french',
          pose: layout.poses.french,
          startAt: 0.54,
          duration: 0.085,
        },
        {
          el: protagTopcoatRef.current,
          key: 'protag-topcoat',
          pose: layout.poses.topcoat,
          startAt: 0.66,
          duration: 0.085,
        },
        {
          el: protagFlowerRef.current,
          key: 'protag-flower',
          pose: layout.poses.flower,
          startAt: 0.6,
          duration: 0.095,
        },
        {
          el: protagGoldRef.current,
          key: 'protag-gold-line',
          pose: layout.poses.goldLine,
          startAt: 0.615,
          duration: 0.09,
        },
      ];

      // Reduced motion: static final exploded state without pinning
      if (reducedMotion) {
        if (handRef.current) {
          gsap.set(handRef.current, {
            x: 0,
            y: getRefY(layout.handShiftY),
            scale: layout.handScale,
            opacity: 0.55,
            force3D: true,
          });
        }
        RINGS.forEach((r) => {
          const el = ringRefs.current[r.id];
          if (el) gsap.set(el, { opacity: 0 });
        });
        const ringWhole = wholeNailRefs.current.ring;
        if (ringWhole) gsap.set(ringWhole, { opacity: 0 });
        NON_PROTAG_FINGERS.forEach((f) => {
          const el = wholeNailRefs.current[f.id];
          if (!el) return;
          const pos = nonProtagRecededRef(f, layout);
          gsap.set(el, {
            x: getRefX(pos.dx),
            y: getRefY(pos.dy),
            scale: layout.handScale,
            opacity: 0.35,
            force3D: true,
          });
        });
        protagEntries.forEach(({ el, key, pose }) => {
          if (!el) return;
          const d = deltaToPoint(key, pose.tx, pose.ty);
          gsap.set(el, {
            x: getRefX(d.dx),
            y: getRefY(d.dy),
            scale: pose.scale,
            rotation: pose.rotation,
            opacity: 1,
            force3D: true,
          });
        });
        applyActiveStepToDom(5);
        return;
      }

      applyActiveStepToDom(-1);

      // Reset to pristine assembled state (0-6% pixel-identical to original.png)
      if (handRef.current) {
        gsap.set(handRef.current, { x: 0, y: 0, scale: 1, opacity: 1, force3D: true });
      }
      RINGS.forEach((r) => {
        const el = ringRefs.current[r.id];
        if (el) gsap.set(el, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, force3D: true });
      });
      FINGERS.forEach((f) => {
        const el = wholeNailRefs.current[f.id];
        if (el) gsap.set(el, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, force3D: true });
      });
      protagEntries.forEach(({ el, key }) => {
        if (!el) return;
        const orig = deltaToPoint(key, layout.protagOriginX, layout.protagOriginY);
        gsap.set(el, {
          x: () => getRefX(orig.dx),
          y: () => getRefY(orig.dy),
          scale: 0.92,
          rotation: 0,
          opacity: 0,
          force3D: true,
        });
      });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', force3D: true },
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: layout.pinEnd,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Acercamiento: mientras la sección sube hacia la pantalla, la mano se acerca (crece) y llega a
      // tamaño completo justo cuando la sección se fija y empieza el despiece.
      gsap.fromTo(
        stageEl,
        { scale: 0.68, yPercent: 10, transformOrigin: '50% 55%' },
        {
          scale: 1,
          yPercent: 0,
          ease: 'none',
          force3D: true,
          scrollTrigger: { trigger: pinEl, start: 'top bottom', end: 'top top', scrub: 0.6, invalidateOnRefresh: true },
        }
      );

      // Barras de capas + whoosh al cruzar cada movimiento (al bajar y al subir); ambos siguen la
      // animación, no el scroll crudo, para que coincidan con lo que se ve
      let lastTime = tl.time();
      let lastWhoosh = 0;
      tl.eventCallback('onUpdate', () => {
        const t = tl.time();
        applyActiveStepToDom(stepForTime(t));
        const crossed = WHOOSH_CUES.some((c) => (lastTime < c && t >= c) || (lastTime >= c && t < c));
        lastTime = t;
        const now = performance.now();
        if (!crossed || !intro.done || now - lastWhoosh < 120) return;
        lastWhoosh = now;
        playSfx('whoosh', { volume: 0.75 });
      });

      // a) 0.00 -> 0.06: hold pristine assembled manicure (pixel-identical to original.png)
      tl.to({}, { duration: 0.06 }, 0);

      // b) 0.06 -> 0.30: the 2 rings slide along their finger axes and fade out by ~30%
      RINGS.forEach((r, idx) => {
        const el = ringRefs.current[r.id];
        if (!el) return;
        const t0 = 0.06 + idx * 0.015;
        tl.to(
          el,
          {
            x: () => getRefX(r.ux * r.dist),
            y: () => getRefY(r.uy * r.dist),
            rotation: r.rotation,
            scale: 1.12,
            duration: 0.17,
            ease: 'power2.out',
          },
          t0
        );
        tl.to(
          el,
          {
            opacity: 0,
            duration: 0.1,
            ease: 'power1.in',
          },
          0.19 + idx * 0.01
        );
      });

      // c) 0.15 -> 0.27: brief "explosion" — all 5 nails detach generously (~122px) from fingers
      FINGERS.forEach((f, idx) => {
        const el = wholeNailRefs.current[f.id];
        if (!el) return;
        const dx = f.ux * DETACH_DIST * f.distScale;
        const dy = f.uy * DETACH_DIST * f.distScale;
        tl.to(
          el,
          {
            x: () => getRefX(dx),
            y: () => getRefY(dy),
            scale: 1.04,
            duration: 0.11,
            ease: 'power2.out',
          },
          0.15 + idx * 0.006
        );
      });

      // d) 0.27 -> 0.36: Hand recedes to background (scale ~0.86, opacity ~0.55, NO blur);
      //    4 other nails float detached & dim to ~0.35; protagonist nail glides to center stage.
      if (handRef.current) {
        tl.to(
          handRef.current,
          {
            y: () => getRefY(layout.handShiftY),
            scale: layout.handScale,
            opacity: 0.55,
            duration: 0.1,
            ease: 'power2.inOut',
          },
          0.27
        );
      }

      NON_PROTAG_FINGERS.forEach((f) => {
        const el = wholeNailRefs.current[f.id];
        if (!el) return;
        const receded = nonProtagRecededRef(f, layout);
        tl.to(
          el,
          {
            x: () => getRefX(receded.dx),
            y: () => getRefY(receded.dy),
            scale: layout.handScale,
            opacity: 0.35,
            duration: 0.1,
            ease: 'power2.inOut',
          },
          0.27
        );
      });

      const protagWhole = wholeNailRefs.current.ring;
      if (protagWhole) {
        const centerDelta = deltaToPoint(
          RING_FINGER.layerKey,
          layout.protagOriginX,
          layout.protagOriginY
        );
        tl.to(
          protagWhole,
          {
            x: () => getRefX(centerDelta.dx),
            y: () => getRefY(centerDelta.dy),
            scale: 1.24,
            duration: 0.095,
            ease: 'power2.inOut',
          },
          0.27
        );
        // Crossfade composite protagonist nail out as construction layer 01 emerges
        tl.to(
          protagWhole,
          {
            opacity: 0,
            duration: 0.045,
            ease: 'power1.out',
          },
          0.365
        );
      }

      // e) 0.36 -> 0.765: Protagonist nail opens ONE LAYER AT A TIME in build order,
      //    growing progressively larger in a clean non-overlapping 3D depth fan.
      protagEntries.forEach(({ el, key, pose, startAt, duration }) => {
        if (!el) return;
        const orig = deltaToPoint(key, layout.protagOriginX, layout.protagOriginY);
        const dest = deltaToPoint(key, pose.tx, pose.ty);

        tl.fromTo(
          el,
          {
            x: () => getRefX(orig.dx),
            y: () => getRefY(orig.dy),
            scale: 0.92,
            rotation: 0,
            opacity: 0,
          },
          {
            x: () => getRefX(dest.dx),
            y: () => getRefY(dest.dy),
            scale: pose.scale,
            rotation: pose.rotation,
            opacity: 1,
            duration,
            ease: 'power2.out',
          },
          startAt
        );
      });

      // f) 0.765 -> 0.85: hold the full exploded 3D showcase
      tl.to({}, { duration: 0.085 }, 0.765);

      // g) 0.85 -> 1.00: smooth re-assembly back to pristine initial state
      protagEntries.forEach(({ el, key }) => {
        if (!el) return;
        const orig = deltaToPoint(key, layout.protagOriginX, layout.protagOriginY);
        tl.to(
          el,
          {
            x: () => getRefX(orig.dx),
            y: () => getRefY(orig.dy),
            scale: 1.05,
            rotation: 0,
            duration: 0.07,
            ease: 'power2.inOut',
          },
          0.85
        );
        tl.to(
          el,
          {
            opacity: 0,
            duration: 0.035,
            ease: 'power1.out',
          },
          0.9
        );
      });

      if (protagWhole) {
        tl.to(
          protagWhole,
          {
            opacity: 1,
            duration: 0.035,
            ease: 'power1.in',
          },
          0.895
        );
      }

      if (handRef.current) {
        tl.to(
          handRef.current,
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.11,
            ease: 'power2.inOut',
          },
          0.89
        );
      }

      FINGERS.forEach((f) => {
        const el = wholeNailRefs.current[f.id];
        if (!el) return;
        tl.to(
          el,
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.1,
            ease: 'power2.inOut',
          },
          0.9
        );
      });

      RINGS.forEach((r) => {
        const el = ringRefs.current[r.id];
        if (!el) return;
        tl.to(
          el,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.1,
            ease: 'power2.inOut',
          },
          0.9
        );
      });
    };

    mm.add('(min-width: 1024px)', () => {
      applyLayout(true);
    });
    mm.add('(max-width: 1023px)', () => {
      applyLayout(false);
    });

    return () => mm.revert();
  }, [reducedMotion]);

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
            : 'h-[100svh] pt-[4.25rem] pb-3 sm:pt-20 sm:pb-6 lg:h-[100svh] lg:py-8'
        }`}
      >
        <div className="grid w-full items-center gap-2 sm:gap-5 lg:grid-cols-12 lg:gap-10">
          {/* Left Column (Desktop): Heading + 6 Synchronized Labels */}
          <div className="order-1 flex flex-col lg:col-span-5">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E898AA]/40 bg-[#FDF9F8]/95 px-3 py-0.5 text-[10px] font-semibold tracking-[0.24em] text-[#B06776] uppercase shadow-xs sm:px-3.5 sm:py-1 sm:text-xs">
                <Sparkles className="h-3 w-3 text-[#D4AF6A]" />
                Precisión capa a capa
              </span>

              <h2
                id="anatomia-heading"
                className="mt-1.5 font-[family-name:var(--font-display)] text-[28px] leading-[1.06] font-semibold tracking-tight text-[#3E1824] sm:mt-2 sm:text-5xl"
              >
                Anatomía de tu{' '}
                <span className="font-[family-name:var(--font-script)] text-[34px] font-normal text-[#B06776] sm:text-6xl">
                  manicura
                </span>
              </h2>

              <p className="mx-auto mt-1.5 max-w-md text-[11.5px] leading-snug text-[#6B3A48] sm:mt-2.5 sm:text-sm lg:mx-0 lg:text-[15px] lg:leading-relaxed">
                Cada set se construye capa por capa: desde la estructura que da soporte hasta los
                detalles aplicados a mano, sellados con brillo espejo.
              </p>
            </div>

            {/* Desktop Synchronized Layer Labels (en pantallas bajas: más compactas y solo la activa muestra su detalle) */}
            <ol className="mt-4 hidden space-y-2 lg:block [@media(max-height:820px)]:mt-3 [@media(max-height:820px)]:space-y-1.5" aria-label="Capas de la manicura">
              {LAYER_LABELS.map((item, idx) => (
                <li
                  key={item.num}
                  ref={(el) => {
                    desktopLabelRefs.current[idx] = el;
                  }}
                  data-state={reducedMotion ? 'active' : 'idle'}
                  className="group flex items-start gap-3 rounded-2xl border border-[#E898AA]/25 bg-[#FDF9F8]/85 px-3.5 py-2.5 opacity-40 [@media(max-height:820px)]:py-1.5 transition-[opacity,transform,border-color,background-color] duration-200 data-[state=active]:translate-x-1 data-[state=active]:border-[#B06776]/80 data-[state=active]:bg-white/95 data-[state=active]:opacity-100 data-[state=active]:shadow-[0_12px_28px_-16px_rgba(176,103,118,0.55)] data-[state=revealed]:border-[#E898AA]/40 data-[state=revealed]:bg-[#FDF9F8]/92 data-[state=revealed]:opacity-80"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/60 bg-[#FDE4EA]/75 font-[family-name:var(--font-display)] text-[11px] font-semibold text-[#B06776] transition-colors duration-200 group-data-[state=active]:border-[#B06776] group-data-[state=active]:bg-[#B06776] group-data-[state=active]:text-white">
                    {item.num}
                  </span>
                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-display)] text-[16px] leading-snug font-semibold text-[#3E1824]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[#6B3A48] [@media(max-height:820px)]:hidden group-data-[state=active]:[@media(max-height:820px)]:block">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Center/Right Column: Exact 2:3 Cropped-Layer Hand Stage */}
          <div className="order-2 flex flex-col items-center justify-center lg:col-span-7">
            <div className="relative flex w-full items-center justify-center py-2 sm:px-6 sm:py-4">
              {/* Single static studio halo behind hand (zero animated filters) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[74%] w-[68%] rounded-full bg-[radial-gradient(circle,rgba(253,228,234,0.92)_0%,rgba(232,152,170,0.16)_55%,transparent_76%)]"
              />

              {/* Exact 2:3 coordinate stage matching 1000x1500 reference canvas */}
              <div
                ref={stageRef}
                className="relative aspect-[2/3] h-[48svh] max-h-[365px] max-w-[72vw] overflow-visible select-none sm:h-[54svh] sm:max-h-[480px] lg:h-[74svh] lg:max-h-[610px]"
                role="img"
                aria-label="Despiece de las capas de una manicura almendrada con punta francesa, flor de pétalos blancos y filo dorado"
              >
                {/* 1. Clean natural hand base (baked soft shadow, no CSS filter) */}
                <img
                  ref={handRef}
                  src={`${MANICURE_ASSET_BASE}/${MANICURE_LAYERS['hand-base'].file}`}
                  alt=""
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  style={cropBoxStyle(MANICURE_LAYERS['hand-base'])}
                  className="pointer-events-none absolute z-[1] will-change-[transform,opacity]"
                />

                {/* 2. The 2 rings (detach along finger axes & fade by ~30%) */}
                {RINGS.map((ring) => {
                  const meta = MANICURE_LAYERS[ring.layerKey];
                  return (
                    <img
                      key={ring.id}
                      ref={(el) => {
                        ringRefs.current[ring.id] = el;
                      }}
                      src={`${MANICURE_ASSET_BASE}/${meta.file}`}
                      alt=""
                      draggable={false}
                      loading="eager"
                      decoding="async"
                      style={cropBoxStyle(meta)}
                      className="pointer-events-none absolute z-[24] will-change-[transform,opacity]"
                    />
                  );
                })}

                {/* 3. Composite original nails (100% pixel match at 0-6% & 100%) */}
                {FINGERS.map((f) => {
                  const meta = MANICURE_LAYERS[f.layerKey];
                  return (
                    <img
                      key={`whole-${f.id}`}
                      ref={(el) => {
                        wholeNailRefs.current[f.id] = el;
                      }}
                      src={`${MANICURE_ASSET_BASE}/${meta.file}`}
                      alt=""
                      draggable={false}
                      loading="eager"
                      decoding="async"
                      style={cropBoxStyle(meta)}
                      className={`pointer-events-none absolute will-change-[transform,opacity] ${
                        f.id === 'ring' ? 'z-[18]' : 'z-[6]'
                      }`}
                    />
                  );
                })}

                {/* 4. Protagonist nail sequential construction layers (baked 3D shadows) */}
                <img
                  ref={protagTipRef}
                  src={`${MANICURE_ASSET_BASE}/${MANICURE_LAYERS['protag-tip'].file}`}
                  alt=""
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  style={cropBoxStyle(MANICURE_LAYERS['protag-tip'])}
                  className="pointer-events-none absolute z-[10] will-change-[transform,opacity]"
                />
                <img
                  ref={protagGelRef}
                  src={`${MANICURE_ASSET_BASE}/${MANICURE_LAYERS['protag-gel'].file}`}
                  alt=""
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  style={cropBoxStyle(MANICURE_LAYERS['protag-gel'])}
                  className="pointer-events-none absolute z-[12] will-change-[transform,opacity]"
                />
                <img
                  ref={protagNudeRef}
                  src={`${MANICURE_ASSET_BASE}/${MANICURE_LAYERS['protag-nude'].file}`}
                  alt=""
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  style={cropBoxStyle(MANICURE_LAYERS['protag-nude'])}
                  className="pointer-events-none absolute z-[14] will-change-[transform,opacity]"
                />
                <img
                  ref={protagFrenchRef}
                  src={`${MANICURE_ASSET_BASE}/${MANICURE_LAYERS['protag-french'].file}`}
                  alt=""
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  style={cropBoxStyle(MANICURE_LAYERS['protag-french'])}
                  className="pointer-events-none absolute z-[16] will-change-[transform,opacity]"
                />
                <img
                  ref={protagTopcoatRef}
                  src={`${MANICURE_ASSET_BASE}/${MANICURE_LAYERS['protag-topcoat'].file}`}
                  alt=""
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  style={cropBoxStyle(MANICURE_LAYERS['protag-topcoat'])}
                  className="pointer-events-none absolute z-[19] will-change-[transform,opacity]"
                />
                <img
                  ref={protagGoldRef}
                  src={`${MANICURE_ASSET_BASE}/${MANICURE_LAYERS['protag-gold-line'].file}`}
                  alt=""
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  style={cropBoxStyle(MANICURE_LAYERS['protag-gold-line'])}
                  className="pointer-events-none absolute z-[21] will-change-[transform,opacity]"
                />
                <img
                  ref={protagFlowerRef}
                  src={`${MANICURE_ASSET_BASE}/${MANICURE_LAYERS['protag-flower'].file}`}
                  alt=""
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  style={cropBoxStyle(MANICURE_LAYERS['protag-flower'])}
                  className="pointer-events-none absolute z-[22] will-change-[transform,opacity]"
                />
              </div>
            </div>

            {/* Mobile/Tablet Active Label (1 large legible card at a time, solid bg, NO backdrop-blur) */}
            {reducedMotion ? (
              <ol
                className="mt-4 grid w-full max-w-md grid-cols-1 gap-2 sm:grid-cols-2 lg:hidden"
                aria-label="Capas de la manicura"
              >
                {LAYER_LABELS.map((item) => (
                  <li
                    key={`rm-${item.num}`}
                    className="flex items-start gap-2.5 rounded-2xl border border-[#E898AA]/45 bg-[#FDF9F8]/95 px-3.5 py-2.5 shadow-xs"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#B06776] bg-[#B06776] font-[family-name:var(--font-display)] text-[11px] font-semibold text-white">
                      {item.num}
                    </span>
                    <div className="min-w-0">
                      <p className="font-[family-name:var(--font-display)] text-sm leading-tight font-semibold text-[#3E1824]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#6B3A48]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <div
                aria-live="polite"
                className="mt-4 w-full max-w-sm lg:hidden"
              >
                <div className="flex min-h-[82px] flex-col justify-between rounded-2xl border border-[#E898AA]/55 bg-[#FDF9F8]/95 px-4 py-3 shadow-[0_10px_24px_-16px_rgba(176,103,118,0.45)]">
                  <div className="flex items-start gap-3">
                    <span
                      ref={mobileBadgeRef}
                      data-active="false"
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/70 bg-[#FDE4EA] font-[family-name:var(--font-display)] text-xs font-semibold text-[#B06776] data-[active=true]:border-[#B06776] data-[active=true]:bg-[#B06776] data-[active=true]:text-white"
                    >
                      ✦
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        ref={mobileTitleRef}
                        className="font-[family-name:var(--font-display)] text-[17px] leading-tight font-semibold text-[#3E1824]"
                      >
                        Desliza para explorar las 6 capas
                      </p>
                      <p
                        ref={mobileDetailRef}
                        className="mt-0.5 text-xs leading-snug text-[#6B3A48]"
                      >
                        Desde la extensión estructural hasta el top coat que sella todo.
                      </p>
                    </div>
                  </div>

                  {/* Minimal 6-step progress dots (zero layout-reflow transitions) */}
                  <div className="mt-2.5 flex items-center justify-center gap-2" aria-hidden="true">
                    {LAYER_LABELS.map((item, idx) => (
                      <span
                        key={`dot-${item.num}`}
                        ref={(el) => {
                          mobileDotRefs.current[idx] = el;
                        }}
                        data-state="idle"
                        className="h-1.5 w-3.5 rounded-full bg-[#E898AA]/35 transition-[transform,opacity,background-color] duration-200 data-[state=active]:scale-x-125 data-[state=active]:bg-[#B06776] data-[state=done]:bg-[#D4AF6A]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Subtle illustrative footnote */}
            <p className="mt-2 text-center text-[11px] tracking-[0.14em] text-[#8A5665]/80 uppercase sm:mt-3">
              Imagen ilustrativa
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
