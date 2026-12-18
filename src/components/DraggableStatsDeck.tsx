'use client';

import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GripHorizontal, RotateCcw } from 'lucide-react';

interface DraggableStatsDeckProps {
  publicRepos: number;
  flagshipCount: number;
}

interface StatCardConfig {
  id: string;
  tag: string;
  value: string;
  label: string;
  color: string;
  textColor: string;
  rotate: number;
}

export function DraggableStatsDeck({ publicRepos, flagshipCount }: DraggableStatsDeckProps) {
  const prefersReducedMotion = useReducedMotion();
  const boardRef = useRef<HTMLDivElement>(null);
  const [resetKey, setResetKey] = useState(0);
  const [topCard, setTopCard] = useState<string | null>(null);

  const cards: StatCardConfig[] = [
    {
      id: 'repos',
      tag: 'GITHUB LIVE',
      value: `${publicRepos}+`,
      label: 'Public Repositories Synced',
      color: '#FFB800',
      textColor: '#0A0B0F',
      rotate: -3,
    },
    {
      id: 'role',
      tag: 'CURRENT HQ',
      value: '28SOFT',
      label: 'AI Associate · Production ML',
      color: '#FF3B30',
      textColor: '#FFFFFF',
      rotate: 2.5,
    },
    {
      id: 'flagship',
      tag: 'ACTIVE SQUAD',
      value: `0${flagshipCount}`,
      label: 'Flagship Agentic & RAG Systems',
      color: '#2D7FF9',
      textColor: '#FFFFFF',
      rotate: -2,
    },
    {
      id: 'docmind',
      tag: 'ZERO SHORTCUTS',
      value: '0',
      label: 'LangChain Abstractions in DocMind',
      color: '#F6F4EE',
      textColor: '#0A0B0F',
      rotate: 3,
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono-hud text-xs font-bold uppercase tracking-widest text-[#FFB800]">
            INTERACTIVE DISPATCH BOARD
          </span>
          <h2 className="font-display mt-1 text-3xl uppercase tracking-wide text-white sm:text-4xl">
            DRAG &amp; TOSS THE <span className="text-[#FF3B30]">STATS CARDS</span>
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setResetKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-[#13161E] px-3 py-1.5 font-mono-hud text-xs font-bold uppercase text-[#D0D5E2] transition hover:border-[#FFB800] hover:text-[#FFB800]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Desk
        </button>
      </div>

      <div
        ref={boardRef}
        key={resetKey}
        className="relative overflow-hidden rounded-2xl border-2 border-dashed border-white/15 bg-[#0F1219]/90 p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <motion.div
              key={card.id}
              drag={!prefersReducedMotion}
              dragConstraints={boardRef}
              dragElastic={0.18}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04, rotate: 0 }}
              whileDrag={{ scale: 1.08, cursor: 'grabbing' }}
              onPointerDown={() => setTopCard(card.id)}
              initial={prefersReducedMotion ? false : { rotate: card.rotate }}
              style={{
                backgroundColor: card.color,
                color: card.textColor,
                zIndex: topCard === card.id ? 30 : 10,
              }}
              className="relative cursor-grab select-none rounded-xl border-2 border-[#0A0B0F] p-5 shadow-[6px_6px_0_#000]"
            >
              <div className="flex items-center justify-between font-mono-hud text-[10px] font-bold uppercase tracking-widest opacity-80">
                <span>{card.tag}</span>
                <GripHorizontal className="h-4 w-4" />
              </div>
              <div className="font-display mt-3 text-5xl leading-none tracking-wide">
                {card.value}
              </div>
              <p className="mt-2 font-mono-hud text-xs font-semibold leading-snug opacity-90">
                {card.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
