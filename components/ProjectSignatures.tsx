'use client';

import { motion, useReducedMotion } from 'motion/react';

export function TrueLabelSignature() {
  const reduced = Boolean(useReducedMotion());

  return (
    <div className="bento-preview-box" aria-hidden="true">
      <div className="preview-bar">
        <span className="preview-dot" />
        <span>cloud-run · asia-southeast1</span>
        <motion.span
          className="preview-pulse-tag"
          animate={reduced ? undefined : { opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          live
        </motion.span>
      </div>
      <div className="preview-line">
        <span className="syntax-kw">input</span>: product label + health profile (Firebase)
      </div>
      <motion.div
        className="preview-line"
        animate={reduced ? undefined : { opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        <span className="syntax-gold">analysis</span>: Express + Gemini -&gt; personalized breakdown
      </motion.div>
    </div>
  );
}

export function SmartHomeSignature() {
  const reduced = Boolean(useReducedMotion());

  return (
    <div className="proj-sig-box" aria-hidden="true">
      <div className="sig-flow-nodes">
        <span className="sig-node">Data</span>
        <span className="sig-wire">
          <motion.span
            className="sig-pulse-dot"
            animate={reduced ? undefined : { x: [0, 26], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <span className="sig-node is-accent">BDQ</span>
        <span className="sig-wire">
          <motion.span
            className="sig-pulse-dot"
            animate={reduced ? undefined : { x: [0, 26], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          />
        </span>
        <span className="sig-node is-gold">RPi · MQTT</span>
      </div>
    </div>
  );
}

export function CosmoraSignature() {
  const reduced = Boolean(useReducedMotion());

  const atoms = [
    { cx: 22, cy: 20, r: 3.5, dx: 2, dy: -2, fill: 'var(--accent)', dur: 3.2 },
    { cx: 52, cy: 14, r: 2.8, dx: -2, dy: 2.5, fill: 'var(--gold)', dur: 3.8 },
    { cx: 82, cy: 24, r: 3.8, dx: 2.5, dy: 1.5, fill: 'var(--accent)', dur: 3.5 },
    { cx: 112, cy: 15, r: 2.6, dx: -1.8, dy: -2, fill: 'var(--emerald)', dur: 4.1 },
    { cx: 144, cy: 22, r: 3.2, dx: 1.8, dy: 2, fill: 'var(--accent)', dur: 3.4 },
  ];

  return (
    <div className="proj-sig-box" aria-hidden="true">
      <svg className="cosmora-svg" viewBox="0 0 168 38" fill="none">
        <path
          d="M 22 20 L 52 14 L 82 24 L 112 15 L 144 22"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="1.2"
          strokeDasharray="2 3"
        />
        {atoms.map((a, i) => (
          <motion.circle
            key={i}
            cx={a.cx}
            cy={a.cy}
            r={a.r}
            fill={a.fill}
            animate={
              reduced
                ? undefined
                : {
                    x: [0, a.dx, 0, -a.dx * 0.6, 0],
                    y: [0, a.dy, 0, -a.dy * 0.6, 0],
                  }
            }
            transition={{
              duration: a.dur,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </svg>
    </div>
  );
}
