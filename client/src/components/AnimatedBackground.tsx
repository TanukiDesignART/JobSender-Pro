// ============================================
// AnimatedBackground
//
// Responsible for the slow-moving aurora/blob backdrop behind every
// page: two soft radial-gradient blobs on independent CSS keyframe
// loops (see tailwind.config.js `aurora`), plus a subtle parallax
// shift toward the mouse position. Purely decorative — pointer-
// events are disabled so it never intercepts clicks.
//
// Future improvements:
// - Reduce blob count / pause entirely on low-power devices
// - Theme the blob colors per-route (violet on New Email, mint on Statistics)
// ============================================

import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    function handleMove(e: MouseEvent) {
      const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      el!.style.setProperty('--parallax-x', `${x * 14}px`);
      el!.style.setProperty('--parallax-y', `${y * 14}px`);
    }

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 overflow-hidden bg-ink" aria-hidden="true">
      <div
        className="absolute -top-1/4 -left-1/4 h-[70vw] w-[70vw] max-w-[900px] max-h-[900px] rounded-full opacity-40 blur-[110px] animate-aurora"
        style={{
          background: 'radial-gradient(circle at 30% 30%, #7C6FFF, transparent 65%)',
          transform: 'translate(var(--parallax-x, 0), var(--parallax-y, 0))',
        }}
      />
      <div
        className="absolute -bottom-1/4 -right-1/4 h-[65vw] w-[65vw] max-w-[820px] max-h-[820px] rounded-full opacity-30 blur-[110px] animate-aurora-slow"
        style={{
          background: 'radial-gradient(circle at 60% 60%, #FF9F6E, transparent 65%)',
          transform: 'translate(calc(var(--parallax-x, 0) * -1), calc(var(--parallax-y, 0) * -1))',
        }}
      />
      <div
        className="absolute top-1/3 left-1/2 h-[45vw] w-[45vw] max-w-[560px] max-h-[560px] rounded-full opacity-20 blur-[100px] animate-aurora"
        style={{ background: 'radial-gradient(circle, #34D399, transparent 70%)' }}
      />
      {/* fine grain for texture, keeps flat blur from looking plasticky */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
