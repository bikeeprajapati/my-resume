'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const BAR_COUNT = 48;

function getBarBaseHeight(index: number): number {
  const normalized = index / (BAR_COUNT - 1);
  const waveA = Math.sin(normalized * Math.PI * 3.5) * 0.35 + 0.5;
  const waveB = Math.cos(normalized * Math.PI * 7.2) * 0.22 + 0.3;
  const envelope = Math.sin(normalized * Math.PI);
  return Math.max(20, Math.round((waveA * 0.6 + waveB * 0.4) * (0.45 + envelope * 0.55) * 100));
}

function getBarColor(index: number): string {
  const ratio = index / (BAR_COUNT - 1);
  if (ratio < 0.36) return '#00FF9D';
  if (ratio < 0.68) return '#00F0FF';
  if (ratio < 0.84) return '#38BDF8';
  return '#A855F7';
}

export function SignalWaveform() {
  const prefersReducedMotion = useReducedMotion();
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  return (
    <div
      aria-hidden="true"
      onMouseLeave={() => setHoverIndex(null)}
      className="flex h-16 w-full items-center justify-between gap-[3px] pt-2"
    >
      {Array.from({ length: BAR_COUNT }).map((_, index) => {
        const baseHeight = getBarBaseHeight(index);
        const color = getBarColor(index);
        const distance = hoverIndex === null ? 99 : Math.abs(hoverIndex - index);
        const proximityBoost = distance < 5 ? 1 + (5 - distance) * 0.1 : 1;

        return (
          <motion.span
            key={index}
            onMouseEnter={() => setHoverIndex(index)}
            className="block flex-1 origin-center rounded-full"
            style={{
              height: `${baseHeight}%`,
              backgroundColor: color,
              boxShadow: `0 0 12px -2px ${color}`,
              opacity: 0.9,
            }}
            animate={
              prefersReducedMotion
                ? { scaleY: 1 }
                : {
                    scaleY: [
                      0.5 * proximityBoost,
                      1.2 * proximityBoost,
                      0.68 * proximityBoost,
                      0.5 * proximityBoost,
                    ],
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 2.0 + (index % 7) * 0.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: (index % 11) * 0.07,
                  }
            }
          />
        );
      })}
    </div>
  );
}
