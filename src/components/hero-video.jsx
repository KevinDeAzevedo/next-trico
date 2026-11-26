'use client';

import { useEffect, useRef, useState } from 'react';

export function HeroVideo() {
  const video = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const update = () => {
      setEnabled(motion.matches);
      if (!motion.matches) setPlaying(false);
    };
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  function togglePlayback() {
    const player = video.current;
    if (player.paused) {
      player.play().catch(() => setPlaying(false));
    } else {
      player.pause();
    }
  }

  if (!enabled) return null;
  return <>
    <video ref={video} className="home-hero-video" aria-hidden="true" autoPlay muted loop playsInline
      poster="/pyrenees.webp" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
      <source src="/videos/pyrenees.webm" type="video/webm" />
      <source src="/videos/pyrenees.mp4" type="video/mp4" />
    </video>
    <button className="hero-video-toggle" type="button" onClick={togglePlayback}
      aria-label={playing ? 'Mettre la vidéo en pause' : 'Lire la vidéo'}>
      <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
    </button>
  </>;
}
