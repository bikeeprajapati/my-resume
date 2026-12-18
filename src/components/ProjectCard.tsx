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
      className={`hud-card group flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 ${
        isFlagship ? 'border-emerald-500/30' : ''
      }`}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono-hud text-[11px] text-cyan-200">
            <Cpu className="h-3 w-3 text-emerald-400" />
            {project.category}
          </span>

          <div className="flex items-center gap-2 font-mono-hud text-[11px] text-[#8EA9A2]">
            {project.stars > 0 && (
              <span className="inline-flex items-center gap-1 text-amber-300">
                <Star className="h-3 w-3" />
                {project.stars}
              </span>
            )}
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] uppercase ${
                project.tier === 'flagship'
                  ? 'border border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                  : project.tier === 'foundation'
                    ? 'border border-zinc-500/30 bg-zinc-500/10 text-zinc-300'
                    : 'border border-violet-400/30 bg-violet-500/10 text-violet-200'
              }`}
            >
              {project.tier}
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-emerald-300">
            <Link href={`/projects/${project.slug}`}>{project.displayTitle}</Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A7C2BC]">{project.oneLiner}</p>
        </div>

        {isFlagship && project.architectureSteps.length > 0 && (
          <div className="rounded-xl border border-emerald-500/15 bg-[#07120F]/90 p-3">
            <div className="mb-2 font-mono-hud text-[10px] uppercase tracking-widest text-emerald-400">
              Pipeline Flow
            </div>
            <div className="flex flex-wrap items-center gap-1.5 font-mono-hud text-[11px] text-[#C6DFD9]">
              {project.architectureSteps.map((step, index) => (
                <span key={step.stage} className="inline-flex items-center gap-1.5">
                  <span className="rounded bg-[#0E201B] px-2 py-0.5 text-emerald-200">
                    {step.stage}
                  </span>
                  {index < project.architectureSteps.length - 1 && (
                    <span className="text-cyan-400">→</span>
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
              className="rounded-md border border-emerald-500/15 bg-[#081512] px-2 py-0.5 font-mono-hud text-[11px] text-[#9BB7B0]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-500/15 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono-hud text-xs font-semibold text-emerald-300 transition hover:text-cyan-300"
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
              className="inline-flex items-center gap-1 font-mono-hud text-xs text-[#8EA9A2] transition hover:text-white"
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
              className="inline-flex items-center gap-1 font-mono-hud text-xs text-cyan-300 transition hover:text-emerald-300"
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
