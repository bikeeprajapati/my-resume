import Link from 'next/link';
import { ArrowUpRight, Cpu, ExternalLink, Github, Lock, Star } from 'lucide-react';
import type { PortfolioProject } from '@/lib/github';

interface ProjectCardProps {
  project: PortfolioProject;
  variant?: 'flagship' | 'grid';
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#11141C]/90 p-6 transition hover:-translate-y-0.5 hover:border-[#F5C542]/45">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono-hud text-[11px] text-[#CBD2E0]">
            <Cpu className="h-3 w-3 text-[#F5C542]" />
            {project.category}
          </span>

          <div className="flex items-center gap-2 font-mono-hud text-[11px] text-[#9AA3B5]">
            {project.stars > 0 && (
              <span className="inline-flex items-center gap-1 text-[#F5C542]">
                <Star className="h-3 w-3" />
                {project.stars}
              </span>
            )}
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                project.tier === 'flagship'
                  ? 'border border-[#F5C542]/35 bg-[#F5C542]/10 text-[#F5C542]'
                  : 'border border-white/10 bg-white/[0.04] text-[#9AA3B5]'
              }`}
            >
              {project.tier}
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#F5C542]">
            <Link href={`/projects/${project.slug}`}>{project.displayTitle}</Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A7B0C2]">{project.oneLiner}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.modelsAndStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-black/35 px-2 py-0.5 font-mono-hud text-[11px] text-[#CBD2E0]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono-hud text-xs font-medium text-[#F5C542] transition hover:text-white"
        >
          View Architecture
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        <div className="flex items-center gap-3">
          {project.isPrivate ? (
            <span className="inline-flex items-center gap-1 font-mono-hud text-xs text-[#9AA3B5]">
              <Lock className="h-3 w-3 text-[#F5C542]" />
              Private
            </span>
          ) : (
            project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-hud text-xs text-[#9AA3B5] transition hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                Code
              </a>
            )
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono-hud text-xs text-[#93C5FD] transition hover:text-white"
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
