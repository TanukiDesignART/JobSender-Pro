// ============================================
// GlassCard
//
// Responsible for the single reusable "premium glass surface" used
// everywhere: rounded 28px corners, blurred translucent fill, and a
// pointer-tracked radial glow + border illumination on hover, in the
// spirit of Apple product pages / Linear's card hovers.
//
// Future improvements:
// - Optional "static" variant that skips the mousemove listener for
//   long lists where the perf cost isn't worth it
// ============================================

import { useRef, type MouseEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string; // e.g. 'rgba(124,111,255,0.35)'
  onClick?: () => void;
  as?: 'div' | 'button';
}

export default function GlassCard({
  children,
  className = '',
  glowColor = 'rgba(124,111,255,0.35)',
  onClick,
  as = 'div',
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }

  const Comp = motion[as as 'div'];

  return (
    <Comp
      ref={ref as never}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`glass-panel group relative overflow-hidden text-left ${className}`}
      style={
        {
          '--glow-color': glowColor,
        } as never
      }
    >
      {/* pointer-tracked glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), var(--glow-color), transparent 70%)`,
        }}
      />
      {/* border illumination */}
      <div
        className="pointer-events-none absolute inset-0 rounded-card opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(200px circle at var(--mx, 50%) var(--my, 50%), var(--glow-color), transparent 70%)`,
          WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          padding: '1px',
        }}
      />
      <div className="relative z-10">{children}</div>
    </Comp>
  );
}
