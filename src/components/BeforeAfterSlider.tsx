import { useRef, useState } from 'react';
import { MoveHorizontal, Sparkles } from 'lucide-react';

interface BeforeAfterSliderProps {
  leftImage: string;
  rightImage: string;
  leftLabel: string;
  rightLabel: string;
}

export function BeforeAfterSlider({
  leftImage,
  rightImage,
  leftLabel,
  rightLabel,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(50);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(8, Math.min(92, next)));
  };

  // Punto de inicio del toque: el comparador solo responde a arrastres más horizontales que verticales
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Con el dedo no se mueve al tocar: así un deslizamiento vertical sigue bajando la página
    if (e.pointerType === 'touch') {
      touchStartRef.current = { x: e.clientX, y: e.clientY };
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    if (e.pointerType === 'touch') {
      const start = touchStartRef.current;
      if (!start || Math.abs(e.clientX - start.x) < Math.abs(e.clientY - start.y)) return;
    }
    updateFromClientX(e.clientX);
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Comparador de acabados de uñas"
      aria-valuemin={8}
      aria-valuemax={92}
      aria-valuenow={Math.round(percent)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPercent((p) => Math.max(8, p - 5));
        if (e.key === 'ArrowRight') setPercent((p) => Math.min(92, p + 5));
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      className="group relative aspect-[4/5] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[2rem] border border-[#E898AA]/35 bg-[#FDE4EA] shadow-[0_24px_60px_-24px_rgba(176,103,118,0.4)]"
    >
      {/* Base Right Image */}
      <img
        src={rightImage}
        alt={rightLabel}
        draggable={false}
        className="h-full w-full object-cover"
      />

      {/* Clipped Left Image */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        <img
          src={leftImage}
          alt={leftLabel}
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute top-4 left-4 rounded-full border border-white/60 bg-white/80 px-3.5 py-1 text-xs font-semibold text-[#4A1F2B] shadow-sm backdrop-blur-md">
        {leftLabel}
      </span>
      <span className="pointer-events-none absolute top-4 right-4 inline-flex items-center gap-1 rounded-full border border-[#F9B8CE]/70 bg-[#3E1824]/80 px-3.5 py-1 text-xs font-semibold text-[#FDE4EA] shadow-sm backdrop-blur-md">
        <Sparkles className="h-3 w-3 text-[#D4AF6A]" />
        {rightLabel}
      </span>

      {/* Glowing Divider Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white/95 shadow-[0_0_16px_rgba(255,255,255,0.95)]"
        style={{ left: `${percent}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#E898AA] to-[#B06776] text-white shadow-[0_8px_24px_rgba(176,103,118,0.6)] transition-transform duration-200 group-hover:scale-110">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/45 px-3.5 py-1 text-[11px] font-medium tracking-wider text-white uppercase backdrop-blur-md">
        Desliza para comparar estilos
      </div>
    </div>
  );
}
