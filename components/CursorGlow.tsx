'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * Desktop-only faint lavender cursor glow + subtle tactile pointer ring.
 * Disabled on touch devices and when prefers-reduced-motion is active.
 */
export function CursorGlow() {
  const reduced = Boolean(useReducedMotion());
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    if (reduced) {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      const { clientX, clientY, target } = e;
      const isHoverTarget =
        target instanceof Element &&
        Boolean(target.closest('a, button, input, textarea, [role="button"]'));
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setPos({ x: clientX, y: clientY });
        setInteractive(isHoverTarget);
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        className="cursor-glow"
        aria-hidden="true"
        style={{
          transform: `translate3d(${pos.x - 220}px, ${pos.y - 220}px, 0)`,
        }}
      />
      <div
        className={`cursor-ring ${interactive ? 'is-interactive' : ''}`}
        aria-hidden="true"
        style={{
          transform: `translate3d(${pos.x - 15}px, ${pos.y - 15}px, 0)`,
        }}
      />
    </>
  );
}
