'use client';

import { motion, useReducedMotion } from 'framer-motion';

export function RoboticCore() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64 lg:h-72 lg:w-72"
    >
      {/* Ambient core glow */}
      <div className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.28),rgba(0,255,157,0.12)_45%,transparent_72%)] blur-xl" />

      <svg
        viewBox="0 0 280 280"
        className="relative h-full w-full drop-shadow-[0_0_24px_rgba(0,240,255,0.35)]"
        fill="none"
      >
        <defs>
          <linearGradient id="cyberRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00FF9D" />
            <stop offset="50%" stopColor="#00F0FF" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
          <radialGradient id="corePulse" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#00F0FF" stopOpacity="0.85" />
            <stop offset="75%" stopColor="#00FF9D" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#00FF9D" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer calibration ring */}
        <g className={prefersReducedMotion ? '' : 'animate-spin-slow origin-center'} style={{ transformOrigin: '140px 140px' }}>
          <circle
            cx="140"
            cy="140"
            r="128"
            stroke="url(#cyberRing)"
            strokeWidth="1.2"
            strokeDasharray="18 10 4 10"
            opacity="0.7"
          />
          <circle
            cx="140"
            cy="140"
            r="116"
            stroke="#00F0FF"
            strokeWidth="1"
            strokeDasharray="2 8"
            opacity="0.45"
          />
          {/* Orbiting sensor nodes */}
          <circle cx="140" cy="12" r="4" fill="#00FF9D" />
          <circle cx="268" cy="140" r="3.5" fill="#00F0FF" />
          <circle cx="140" cy="268" r="4" fill="#A855F7" />
          <circle cx="12" cy="140" r="3.5" fill="#00F0FF" />
        </g>

        {/* Counter-rotating mecha armor arcs */}
        <g className={prefersReducedMotion ? '' : 'animate-spin-reverse origin-center'} style={{ transformOrigin: '140px 140px' }}>
          <circle
            cx="140"
            cy="140"
            r="94"
            stroke="url(#cyberRing)"
            strokeWidth="3.5"
            strokeDasharray="55 32 22 32"
            strokeLinecap="round"
            opacity="0.9"
          />
          <circle
            cx="140"
            cy="140"
            r="76"
            stroke="#00FF9D"
            strokeWidth="1.5"
            strokeDasharray="14 14"
            opacity="0.6"
          />
        </g>

        {/* Robotic targeting crosshair ticks */}
        <g stroke="#00F0FF" strokeWidth="1.2" opacity="0.55">
          <line x1="140" y1="32" x2="140" y2="50" />
          <line x1="140" y1="230" x2="140" y2="248" />
          <line x1="32" y1="140" x2="50" y2="140" />
          <line x1="230" y1="140" x2="248" y2="140" />
        </g>

        {/* Hexagonal robotic processor housing */}
        <polygon
          points="140,86 187,113 187,167 140,194 93,167 93,113"
          fill="rgba(4, 15, 22, 0.9)"
          stroke="url(#cyberRing)"
          strokeWidth="2"
        />

        {/* Inner hexagonal neural lattice */}
        <polygon
          points="140,104 171,122 171,158 140,176 109,158 109,122"
          fill="rgba(0, 240, 255, 0.08)"
          stroke="#00F0FF"
          strokeWidth="1.2"
          opacity="0.85"
        />

        {/* Pulsing AI plasma iris */}
        <motion.circle
          cx="140"
          cy="140"
          r="26"
          fill="url(#corePulse)"
          animate={prefersReducedMotion ? { scale: 1 } : { scale: [0.88, 1.12, 0.88] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '140px 140px' }}
        />
        <circle cx="140" cy="140" r="8" fill="#FFFFFF" />
      </svg>

      {/* Floating robotic HUD tag */}
      <div className="absolute -bottom-1 rounded-full border border-[#00F0FF]/40 bg-[#041017]/95 px-3 py-1 font-mono-hud text-[10px] tracking-[0.2em] text-[#00F0FF] shadow-[0_0_20px_-4px_rgba(0,240,255,0.65)]">
        NEURAL CORE :: ONLINE
      </div>
    </div>
  );
}
