'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { withBasePath } from '../content/profile';

type Mode = 'day' | 'night';

interface LayerProps {
  mode: Mode;
  active: boolean;
  paused: boolean;
  allowVideo: boolean;
}

function BackdropLayer({ mode, active, paused, allowVideo }: LayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed || !allowVideo) return;

    const syncPlayback = () => {
      if (!active || paused || document.hidden) {
        video.pause();
      } else {
        video.play().catch(() => {
          // Autoplay may be restricted by browser battery saver policies; poster remains visible.
        });
      }
    };

    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => document.removeEventListener('visibilitychange', syncPlayback);
  }, [active, paused, allowVideo, videoFailed]);

  return (
    <div
      className="backdrop-layer"
      style={{
        opacity: active ? 1 : 0,
        zIndex: active ? 1 : 0,
      }}
    >
      <div
        className="backdrop-poster"
        style={{ backgroundImage: `url('${withBasePath(`/backgrounds/${mode}.webp`)}')` }}
      />
      {allowVideo && !videoFailed && (
        <video
          ref={videoRef}
          className="backdrop-video"
          src={withBasePath(`/backgrounds/${mode}.mp4`)}
          poster={withBasePath(`/backgrounds/${mode}.webp`)}
          muted
          loop
          playsInline
          preload={active ? 'metadata' : 'none'}
          onError={() => setVideoFailed(true)}
        />
      )}
    </div>
  );
}

export function HeroBackdrop({
  dark,
  paused,
  onMediaCapabilityChange,
}: {
  dark: boolean;
  paused: boolean;
  onMediaCapabilityChange?: (videoAllowed: boolean) => void;
}) {
  const reduced = Boolean(useReducedMotion());
  const [isMobileOrSaveData, setIsMobileOrSaveData] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const check = () => {
      const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      const saveData = Boolean(conn?.saveData);
      const next = mq.matches || saveData;
      setIsMobileOrSaveData(next);
      onMediaCapabilityChange?.(!reduced && !next);
    };
    check();
    mq.addEventListener('change', check);
    return () => mq.removeEventListener('change', check);
  }, [reduced, onMediaCapabilityChange]);

  const allowVideo = !reduced && !isMobileOrSaveData;
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, allowVideo ? 72 : 0]);
  const scale = useTransform(scrollY, [0, 800], [1, allowVideo ? 1.05 : 1]);

  return (
    <div className="backdrop-shell" aria-hidden="true">
      <motion.div style={{ position: 'absolute', inset: 0, y, scale }}>
        <BackdropLayer mode="night" active={dark} paused={paused} allowVideo={allowVideo} />
        <BackdropLayer mode="day" active={!dark} paused={paused} allowVideo={allowVideo} />
      </motion.div>
      <div className="veil" />
    </div>
  );
}
