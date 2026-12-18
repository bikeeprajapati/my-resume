import Link from 'next/link';
import { ArrowUpRight, Cpu, ExternalLink, Github, Star } from 'lucide-react';
import type { PortfolioProject } from '@/lib/github';

interface ProjectCardProps {
  project: PortfolioProject;
  variant?: 'flagship' | 'grid';
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="dispatch-panel group flex flex-col justify-between rounded-xl p-6 hover:-translate-y-1">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#2D7FF9]/45 bg-[#2D7FF9]/15 px-2.5 py-0.5 font-mono-hud text-[11px] font-bold text-[#93C5FD]">
            <Cpu className="h-3 w-3 text-[#FFB800]" />
            {project.category}
          </span>

          <div className="flex items-center gap-2 font-mono-hud text-[11px] text-[#9AA3B5]">
            {project.stars > 0 && (
              <span className="inline-flex items-center gap-1 font-bold text-[#FFB800]">
                <Star className="h-3 w-3" />
                {project.stars}
              </span>
            )}
            <span
              className={`rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                project.tier === 'flagship'
                  ? 'bg-[#FF3B30] text-white'
                  : project.tier === 'foundation'
                    ? 'border border-white/15 bg-white/5 text-[#9AA3B5]'
                    : 'bg-[#FFB800] text-[#0A0B0F]'
              }`}
            >
              {project.tier}
            </span>
          </div>
        </div>

        <div>
          <h3 className="font-display text-2xl uppercase tracking-wide text-[#F6F4EE] transition-colors group-hover:text-[#FFB800]">
            <Link href={`/projects/${project.slug}`}>{project.displayTitle}</Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD2E0]">{project.oneLiner}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.modelsAndStack.map((tech) => (
            <span
              key={tech}
              className="rounded-sm border border-white/15 bg-black/40 px-2 py-0.5 font-mono-hud text-[11px] text-[#D0D5E2]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono-hud text-xs font-bold uppercase text-[#FFB800] transition hover:text-white"
        >
          Open Case File
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        <div className="flex items-center gap-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono-hud text-xs text-[#9AA3B5] transition hover:text-white"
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
              className="inline-flex items-center gap-1 font-mono-hud text-xs font-bold text-[#93C5FD] transition hover:text-[#FFB800]"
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
