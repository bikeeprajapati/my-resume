'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const BAR_COUNT = 44;

function getBarBaseHeight(index: number): number {
  const normalized = index / (BAR_COUNT - 1);
  const waveA = Math.sin(normalized * Math.PI * 3.5) * 0.35 + 0.5;
  const waveB = Math.cos(normalized * Math.PI * 7.2) * 0.22 + 0.3;
  const envelope = Math.sin(normalized * Math.PI);
  return Math.max(18, Math.round((waveA * 0.6 + waveB * 0.4) * (0.45 + envelope * 0.55) * 100));
}

function getBarColor(index: number): string {
  const ratio = index / (BAR_COUNT - 1);
  if (ratio < 0.38) return '#10B981';
  if (ratio < 0.68) return '#06B6D4';
  if (ratio < 0.85) return '#3B82F6';
  return '#8B5CF6';
}

export function SignalWaveform() {
  const prefersReducedMotion = useReducedMotion();
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  return (
    <div
      aria-hidden="true"
      onMouseLeave={() => setHoverIndex(null)}
      className="flex h-14 w-full items-center justify-between gap-[3px] pt-2"
    >
      {Array.from({ length: BAR_COUNT }).map((_, index) => {
        const baseHeight = getBarBaseHeight(index);
        const color = getBarColor(index);
        const distance = hoverIndex === null ? 99 : Math.abs(hoverIndex - index);
        const proximityBoost = distance < 5 ? 1 + (5 - distance) * 0.08 : 1;

        return (
          <motion.span
            key={index}
            onMouseEnter={() => setHoverIndex(index)}
            className="block flex-1 rounded-full origin-center"
            style={{
              height: `${baseHeight}%`,
              backgroundColor: color,
              opacity: 0.85,
            }}
            animate={
              prefersReducedMotion
                ? { scaleY: 1 }
                : {
                    scaleY: [
                      0.55 * proximityBoost,
                      1.15 * proximityBoost,
                      0.7 * proximityBoost,
                      0.55 * proximityBoost,
                    ],
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 2.2 + (index % 7) * 0.22,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: (index % 11) * 0.08,
                  }
            }
          />
        );
      })}
    </div>
  );
}
