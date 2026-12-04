import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const dotX = useSpring(mouseX, { stiffness: 500, damping: 32 });
  const dotY = useSpring(mouseY, { stiffness: 500, damping: 32 });

  const ringX = useSpring(mouseX, { stiffness: 160, damping: 24 });
  const ringY = useSpring(mouseY, { stiffness: 160, damping: 24 });

  const glowX = useSpring(mouseX, { stiffness: 80, damping: 28 });
  const glowY = useSpring(mouseY, { stiffness: 80, damping: 28 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"], [role="slider"]'),
      );
      setIsHoveringInteractive(interactive);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Cursor Spotlight Glow (#13, #14) */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none fixed top-0 left-0 z-30 -mt-36 -ml-36 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(249,184,206,0.22)_0%,rgba(212,175,106,0.08)_42%,transparent_72%)] blur-xl"
      />

      {/* Soft Trailing Ring (#19, #20) */}
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isHoveringInteractive ? 1.55 : 1,
          borderColor: isHoveringInteractive ? 'rgba(176, 103, 118, 0.85)' : 'rgba(232, 152, 170, 0.65)',
          backgroundColor: isHoveringInteractive ? 'rgba(249, 184, 206, 0.16)' : 'rgba(249, 184, 206, 0)',
        }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none fixed top-0 left-0 z-50 -mt-5 -ml-5 h-10 w-10 rounded-full border"
      />

      {/* Precision Center Spark Dot */}
      <motion.div
        aria-hidden="true"
        style={{ x: dotX, y: dotY }}
        animate={{ scale: isHoveringInteractive ? 0.5 : 1 }}
        className="pointer-events-none fixed top-0 left-0 z-50 -mt-1 -ml-1 h-2 w-2 rounded-full bg-[#B06776] shadow-[0_0_12px_#E898AA]"
      />
    </>
  );
}
