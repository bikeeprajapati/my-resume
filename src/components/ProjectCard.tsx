import Link from 'next/link';
import { ArrowUpRight, Cpu, ExternalLink, Github, Star } from 'lucide-react';
import type { PortfolioProject } from '@/lib/github';

interface ProjectCardProps {
  project: PortfolioProject;
  variant?: 'flagship' | 'grid';
}

export function ProjectCard({ project, variant = 'grid' }: ProjectCardProps) {
  const isFlagship = variant === 'flagship';

  return (
    <article
      className={`hud-card group flex flex-col justify-between overflow-hidden rounded-2xl p-6 hover:-translate-y-1 ${
        isFlagship ? 'border-[#00F0FF]/35' : ''
      }`}
    >
      {/* Top laser accent on flagship modules */}
      {isFlagship && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00FF9D] via-[#00F0FF] to-[#A855F7] opacity-75 transition-opacity group-hover:opacity-100"
        />
      )}

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-2.5 py-0.5 font-mono-hud text-[11px] text-[#A8F7FF]">
            <Cpu className="h-3 w-3 text-[#00FF9D]" />
            {project.category}
          </span>

          <div className="flex items-center gap-2 font-mono-hud text-[11px] text-[#7EA8B6]">
            {project.stars > 0 && (
              <span className="inline-flex items-center gap-1 text-amber-300">
                <Star className="h-3 w-3" />
                {project.stars}
              </span>
            )}
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                project.tier === 'flagship'
                  ? 'border border-[#00FF9D]/40 bg-[#00FF9D]/10 text-[#00FF9D]'
                  : project.tier === 'foundation'
                    ? 'border border-zinc-500/30 bg-zinc-500/10 text-zinc-300'
                    : 'border border-[#A855F7]/40 bg-[#A855F7]/10 text-[#D8B4FE]'
              }`}
            >
              {project.tier}
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#00F0FF]">
            <Link href={`/projects/${project.slug}`}>{project.displayTitle}</Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#9EC3CE]">{project.oneLiner}</p>
        </div>

        {isFlagship && project.architectureSteps.length > 0 && (
          <div className="rounded-xl border border-[#00F0FF]/20 bg-[#040D13]/95 p-3">
            <div className="mb-2 font-mono-hud text-[10px] uppercase tracking-[0.18em] text-[#00FF9D]">
              Neural Pipeline Flow
            </div>
            <div className="flex flex-wrap items-center gap-1.5 font-mono-hud text-[11px] text-[#D4FAFF]">
              {project.architectureSteps.map((step, index) => (
                <span key={step.stage} className="inline-flex items-center gap-1.5">
                  <span className="rounded border border-[#00F0FF]/20 bg-[#081C26] px-2 py-0.5 text-[#A8F7FF]">
                    {step.stage}
                  </span>
                  {index < project.architectureSteps.length - 1 && (
                    <span className="text-[#00FF9D]">→</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {project.modelsAndStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#00F0FF]/15 bg-[#05121A] px-2 py-0.5 font-mono-hud text-[11px] text-[#8EB7C4]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#00F0FF]/15 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono-hud text-xs font-semibold text-[#00FF9D] transition hover:text-[#00F0FF]"
        >
          Architecture and Details
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        <div className="flex items-center gap-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono-hud text-xs text-[#7EA8B6] transition hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              Code
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono-hud text-xs text-[#00F0FF] transition hover:text-[#00FF9D]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
