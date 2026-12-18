interface DraggableStatsDeckProps {
  publicRepos: number;
  flagshipCount: number;
}

export function DraggableStatsDeck({ publicRepos, flagshipCount }: DraggableStatsDeckProps) {
  const metrics = [
    {
      label: 'Current Role',
      value: '28Softwares',
      detail: 'AI Associate building production ML and agentic workflows',
    },
    {
      label: 'Flagship Systems',
      value: `0${flagshipCount}`,
      detail: 'Production AI, hybrid RAG, and stateful LangGraph engines',
    },
    {
      label: 'Open Source',
      value: `${publicRepos}+`,
      detail: 'Public GitHub repositories synced dynamically via ISR',
    },
    {
      label: 'Education',
      value: 'Dec 2026',
      detail: 'Bachelor of Information Management, Shanker Dev Campus',
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-white/10 bg-[#11141C]/90 p-5 transition hover:border-[#F5C542]/40"
          >
            <div className="font-mono-hud text-[11px] uppercase tracking-wider text-[#9AA3B5]">
              {metric.label}
            </div>
            <div className="mt-2 text-2xl font-bold tracking-tight text-white">
              {metric.value}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9AA3B5]">{metric.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
