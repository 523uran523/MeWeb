import { ReactNode, useRef, useState } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  accent?: boolean;
  maxTilt?: number;
}

export function TiltCard({
  children,
  className = '',
  accent = false,
  maxTilt = 4.5,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;

    setTransform(`perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`);
    setSpotlight({ x: px * 100, y: py * 100, active: true });
  };

  const handlePointerLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg)');
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transform }}
      className={`glass-surface ${accent ? 'glass-accent' : ''} transition-[transform,border-color,box-shadow] duration-200 ease-out will-change-transform hover:border-cyan-500/35 dark:hover:border-cyan-400/30 hover:shadow-[0_18px_48px_-24px_rgba(34,211,238,0.32)] ${className}`}
    >
      {/* Subtle pointer radial sheen */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 ${
          spotlight.active ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(34, 211, 238, 0.09), transparent 60%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
