import { type ReactNode, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: 'primary' | 'secondary' | 'champagne' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
}

export function MagneticButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = 'primary',
  className = '',
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 280, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 280, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.22);
    y.set(dy * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variantClasses: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
    primary:
      'bg-gradient-to-r from-[#B06776] via-[#C87687] to-[#B06776] text-white shadow-[0_14px_34px_-10px_rgba(176,103,118,0.68)] hover:shadow-[0_18px_40px_-8px_rgba(176,103,118,0.8)]',
    secondary:
      'glass-coquette text-[#4A1F2B] hover:border-[#B06776] hover:bg-white/90',
    champagne:
      'bg-gradient-to-r from-[#E898AA] via-[#F4B3C4] to-[#D4AF6A] text-[#3E1824] font-semibold shadow-[0_14px_34px_-10px_rgba(232,152,170,0.65)]',
    ghost:
      'border border-[#E898AA]/50 bg-transparent text-[#4A1F2B] hover:bg-[#FDE4EA]/70',
  };

  const sharedClasses = `light-sweep inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 active:scale-[0.97] ${variantClasses[variant]} ${className}`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      {href ? (
        <a href={href} target={target} rel={rel} onClick={onClick} className={sharedClasses}>
          {children}
        </a>
      ) : (
        <button type={type} onClick={onClick} className={sharedClasses}>
          {children}
        </button>
      )}
    </motion.div>
  );
}
