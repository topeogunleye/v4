'use client';

import { useEffect, useRef } from 'react';

/** Soft teal glow that follows the cursor (disabled for reduced motion / touch). */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    const move = (e: MouseEvent) => {
      el.style.background = `radial-gradient(600px at ${e.clientX}px ${e.clientY}px, rgba(94, 234, 212, 0.08), transparent 80%)`;
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return <div ref={ref} className="pointer-events-none fixed inset-0 z-30 hidden lg:block" aria-hidden="true" />;
}
