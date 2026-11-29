'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SgMonogramProps {
  size?: number;
  className?: string;
}

/**
 * Custom calligraphic "Sg" monogram with circular swash flourish.
 * Automatically switches to a heavier, simplified stroke weight below 44px.
 */
export function SgMonogram({ size = 48, className = '' }: SgMonogramProps) {
  const reduced = Boolean(useReducedMotion());
  const [hovered, setHovered] = useState(false);
  const compact = size < 44;

  // Main circular swash that sweeps past the circle into a right-hand flourish
  const mainSwashPath =
    'M 49 16 C 43 7 30 4 19 8 C 8 12 4 24 8 35 C 12 46 25 51 37 47 C 47 44 53 34 52 24 C 51 17 45 11 38 10';
  // Extension flourish that reveals slightly further on hover/focus
  const flourishTailPath = 'M 38 10 C 46 9 54 12 58 17';
  // Delicate inner lower ornament curve (omitted in compact <44px version for clarity)
  const innerOrnamentPath = 'M 14 42 C 22 48 34 49 43 43';

  return (
    <span
      className={`sg-monogram ${compact ? 'is-compact' : ''} ${className}`}
      style={{ width: size, height: size }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span className="sr-only">Supriya Gali</span>
      <svg
        width={size}
        height={size}
        viewBox="0 0 60 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        <title>Supriya Gali</title>

        {/* Primary circular swash */}
        <motion.path
          d={mainSwashPath}
          stroke="currentColor"
          strokeWidth={compact ? 2.2 : 1.35}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: 1, opacity: 0.92 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
          }
        />

        {/* Hover-extending flourish tail */}
        <motion.path
          d={flourishTailPath}
          stroke="currentColor"
          strokeWidth={compact ? 2.1 : 1.3}
          strokeLinecap="round"
          initial={reduced ? { pathLength: 0.5, opacity: 0.75 } : { pathLength: 0.28, opacity: 0.55 }}
          animate={{
            pathLength: hovered && !reduced ? 1 : 0.35,
            opacity: hovered ? 1 : 0.65,
          }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
          }
        />

        {/* Secondary delicate accent arc for >= 44px */}
        {!compact && (
          <motion.path
            d={innerOrnamentPath}
            stroke="currentColor"
            strokeWidth={0.95}
            strokeLinecap="round"
            initial={reduced ? { pathLength: 1, opacity: 0.45 } : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: hovered ? 0.75 : 0.45 }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }
            }
          />
        )}

        {/* Script "Sg" letters with no full stop */}
        <motion.text
          x="29"
          y="34.5"
          textAnchor="middle"
          fill="currentColor"
          className="sg-script-letters"
          style={{
            fontFamily: "var(--font-script), 'Great Vibes', cursive",
            fontSize: compact ? '25px' : '24px',
            fontWeight: 400,
            letterSpacing: '-0.03em',
          }}
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduced ? { duration: 0 } : { duration: 0.5, delay: 0.28, ease: 'easeOut' }}
        >
          Sg
        </motion.text>
      </svg>
    </span>
  );
}
