'use client';

const CAPABILITIES = [
  'LangGraph Agents',
  'Hybrid RAG Pipelines',
  'FastAPI Inference Services',
  'FAISS Vector Search',
  'PostgreSQL & PostGIS',
  'LLM Evaluation',
  'Docker & GitHub Actions',
  'Next.js & TypeScript',
];

export function KineticTypeSlider() {
  return (
    <section
      aria-label="Core engineering capabilities"
      className="border-y border-white/10 bg-[#0D1017] py-4 overflow-hidden"
    >
      <div className="animate-marquee-fast flex w-max items-center gap-8">
        {[...CAPABILITIES, ...CAPABILITIES].map((item, idx) => (
          <span
            key={`cap-${idx}`}
            className="inline-flex items-center gap-8 whitespace-nowrap font-mono-hud text-xs font-medium uppercase tracking-[0.2em] text-[#CBD2E0]"
          >
            <span>{item}</span>
            <span className="text-[#F5C542]/60">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}
