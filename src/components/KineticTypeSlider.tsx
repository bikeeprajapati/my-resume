'use client';

import { useState } from 'react';

const ROW_ONE = [
  'LANGGRAPH AGENTS',
  'HYBRID RAG',
  'FASTAPI INFERENCE',
  'FAISS VECTOR SEARCH',
  'POSTGIS GEOSPATIAL',
  'PRODUCTION ML',
];

const ROW_TWO = [
  '28SOFTWARES AI',
  'BIKEEPRAJAPATI.COM.NP',
  'DRISTI CLIMATE ENGINE',
  'MAIL-AGENT',
  'DOCMIND FROM SCRATCH',
  'DOCKER & CI/CD',
];

export function KineticTypeSlider() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Interactive typography ticker" className="my-8 overflow-hidden border-y-2 border-white/15 bg-[#11141C] py-5">
      <div className="mx-auto mb-3 flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <span className="font-mono-hud text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFB800]">
          LIVE DISPATCH TICKER // INTERACTIVE
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="rounded-sm border border-white/20 px-2.5 py-0.5 font-mono-hud text-[10px] font-bold uppercase text-[#D0D5E2] transition hover:border-[#FFB800] hover:text-[#FFB800]"
        >
          {paused ? 'Resume Feed' : 'Pause Feed'}
        </button>
      </div>

      <div className="space-y-2">
        <div
          className="animate-marquee-fast flex w-max gap-8"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="font-display flex items-center gap-8 whitespace-nowrap text-4xl uppercase tracking-wider text-white sm:text-5xl"
            >
              <span>{item}</span>
              <span className="text-[#FF3B30]">★</span>
            </span>
          ))}
        </div>

        <div
          className="animate-marquee-reverse flex w-max gap-8"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="font-display flex items-center gap-8 whitespace-nowrap text-4xl uppercase tracking-wider text-[#FFB800]/85 sm:text-5xl"
            >
              <span>{item}</span>
              <span className="text-[#2D7FF9]">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
