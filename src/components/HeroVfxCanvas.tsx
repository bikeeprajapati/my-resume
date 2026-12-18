'use client';

import { useEffect, useRef } from 'react';

interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  color: string;
}

const COLORS = [
  '245, 197, 66', // warm dispatch gold
  '255, 224, 150', // soft warm dust
  '56, 189, 248', // cobalt drone plasma
  '134, 239, 172', // emerald tablet glow
];

/** Live 60fps atmospheric dust motes & subtle workshop sparks over the hero scene */
export function HeroVfxCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return;
    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;
    const context = ctx;

    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const motes: Mote[] = Array.from({ length: 55 }, () => ({
      x: Math.random() * Math.max(width, 1200),
      y: Math.random() * Math.max(height, 700),
      vx: (Math.random() - 0.35) * 0.45,
      vy: -0.18 - Math.random() * 0.45,
      radius: 0.9 + Math.random() * 2.2,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    let raf = 0;
    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';

      for (const m of motes) {
        m.x += m.vx + Math.sin(time * 0.0008 + m.phase) * 0.18;
        m.y += m.vy;

        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        const twinkle = 0.55 + Math.sin(time * 0.0025 + m.phase) * 0.45;
        const glow = context.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius * 3.5);
        glow.addColorStop(0, `rgba(${m.color}, ${m.alpha * twinkle})`);
        glow.addColorStop(1, `rgba(${m.color}, 0)`);

        context.fillStyle = glow;
        context.beginPath();
        context.arc(m.x, m.y, m.radius * 3.5, 0, Math.PI * 2);
        context.fill();
      }

      context.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
