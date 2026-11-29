'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/**
 * Ambient dusk -> night -> dawn color shift linked to page scroll.
 * Pure opacity transforms on fixed GPU-composited layers.
 */
export function SkyShift() {
  const reduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll();

  const duskOpacity = useTransform(scrollYProgress, [0, 0.28, 0.45], [0.28, 0.14, 0]);
  const nightOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.82], [0, 0.3, 0.08]);
  const dawnOpacity = useTransform(scrollYProgress, [0.68, 0.88, 1], [0, 0.22, 0.34]);

  if (reduced) return null;

  return (
    <div className="sky-shift-wrap" aria-hidden="true">
      <motion.div className="sky-layer sky-dusk" style={{ opacity: duskOpacity }} />
      <motion.div className="sky-layer sky-night" style={{ opacity: nightOpacity }} />
      <motion.div className="sky-layer sky-dawn" style={{ opacity: dawnOpacity }} />
    </div>
  );
}
