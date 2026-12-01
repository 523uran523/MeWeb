import { useEffect, useRef, useState } from 'react';

export function AmbientBackground() {
  const glowRef = useRef<HTMLDivElement>(null);
  const [mouseActive, setMouseActive] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!mouseActive) setMouseActive(true);
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          if (glowRef.current) {
            glowRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
          }
          rafId = 0;
        });
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mouseActive]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle Aurora Orbs */}
      <div
        className="absolute -left-[14vmax] -top-[18vmax] h-[52vmax] w-[52vmax] rounded-full opacity-35 dark:opacity-45"
        style={{
          background: 'radial-gradient(circle, rgba(34,211,238,0.22), transparent 65%)',
        }}
      />
      <div
        className="absolute -right-[14vmax] top-[12vh] h-[46vmax] w-[46vmax] rounded-full opacity-30 dark:opacity-45"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.22), transparent 65%)',
        }}
      />
      <div
        className="absolute left-[20vw] -bottom-[20vmax] h-[38vmax] w-[38vmax] rounded-full opacity-20 dark:opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(244,114,182,0.16), transparent 65%)',
        }}
      />

      {/* Masked Perspective Grid */}
      <div className="ambient-grid absolute inset-0 opacity-60 dark:opacity-40" />

      {/* Mouse Spotlight Glow */}
      <div
        ref={glowRef}
        className={`fixed left-0 top-0 -ml-[260px] -mt-[260px] h-[520px] w-[520px] rounded-full transition-opacity duration-300 will-change-transform ${
          mouseActive ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.10), rgba(139,92,246,0.06) 42%, transparent 68%)',
        }}
      />
    </div>
  );
}
