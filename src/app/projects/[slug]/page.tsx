import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Box, CheckCircle2, Cpu, ExternalLink, Github, Layers, Lock, Star } from 'lucide-react';
import { getMergedProjects, getProjectBySlug } from '@/lib/github';
import { getHuggingFaceSpaceStatus } from '@/lib/huggingface';
import { ReadmeViewer } from '@/components/ReadmeViewer';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getMergedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: 'Project Not Found | Bikee Prajapati' };
  }
  return {
    title: `${project.displayTitle} | Bikee Prajapati`,
    description: project.oneLiner,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hfStatus = project.hfSpaceId
    ? await getHuggingFaceSpaceStatus(project.hfSpaceId)
    : null;

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 pb-14 pt-24 sm:px-6 sm:pt-28">
      <Link
        href="/#explorer"
        className="inline-flex items-center gap-2 font-mono-hud text-xs text-emerald-300 transition hover:text-cyan-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to AI Systems
      </Link>

      {/* Header Module */}
      <header className="hud-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono-hud text-xs text-cyan-200">
            <Cpu className="h-3.5 w-3.5 text-emerald-400" />
            {project.category}
          </span>

          <div className="flex flex-wrap items-center gap-2 font-mono-hud text-xs">
            {hfStatus && hfStatus !== 'UNKNOWN' && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                HF Space: {hfStatus}
              </span>
            )}
            {project.stars > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-0.5 text-amber-200">
                <Star className="h-3 w-3" />
                {project.stars}
              </span>
            )}
          </div>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {project.displayTitle}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#A7C2BC]">{project.oneLiner}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.modelsAndStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-emerald-500/20 bg-[#081512] px-2.5 py-1 font-mono-hud text-xs text-emerald-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-emerald-500/15 pt-5">
          {project.isPrivate ? (
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 font-mono-hud text-xs text-[#9AA3B5]">
              <Lock className="h-3.5 w-3.5 text-[#F5C542]" />
              Private Production Repository
            </span>
          ) : (
            project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-[#081713] px-4 py-2 font-mono-hud text-xs font-medium text-white transition hover:border-emerald-400"
              >
                <Github className="h-4 w-4 text-emerald-400" />
                GitHub Repository
              </a>
            )
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-2 font-mono-hud text-xs font-semibold text-[#04120E] transition hover:brightness-110"
            >
              <ExternalLink className="h-4 w-4" />
              Open Live Demo
            </a>
          )}
          {project.dockerUrl && (
            <a
              href={project.dockerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 font-mono-hud text-xs text-cyan-200 transition hover:border-cyan-300"
            >
              <Box className="h-4 w-4" />
              Docker Hub
            </a>
          )}
        </div>
      </header>

      {/* Architecture Pipeline Breakdown */}
      <section className="hud-card rounded-2xl p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-2 font-mono-hud text-xs uppercase tracking-widest text-emerald-400">
          <Layers className="h-4 w-4" />
          System Architecture and Pipeline
        </div>
        <p className="mb-6 text-sm leading-relaxed text-[#A7C2BC]">{project.problemStatement}</p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {project.architectureSteps.map((step, index) => (
            <div
              key={step.stage}
              className="rounded-xl border border-emerald-500/20 bg-[#07120F] p-4"
            >
              <div className="font-mono-hud text-[11px] text-cyan-300">
                STAGE 0{index + 1}
              </div>
              <h2 className="mt-1 text-base font-semibold text-white">{step.stage}</h2>
              <p className="mt-1.5 text-sm text-[#9BB7B0]">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Trade-offs & Evaluation */}
      <section className="hud-card rounded-2xl p-6 sm:p-8">
        <h2 className="font-mono-hud text-xs uppercase tracking-widest text-violet-300">
          Engineering Tradeoffs and Evaluation
        </h2>
        <ul className="mt-4 space-y-2.5 text-sm text-[#B7D0CA]">
          {project.engineeringTradeoffs.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {project.evaluationNotes && (
          <div className="mt-5 rounded-xl border border-violet-400/20 bg-violet-500/5 p-4 text-sm text-violet-100">
            <span className="font-mono-hud text-xs uppercase tracking-wider text-violet-300">
              Evaluation Note:{' '}
            </span>
            {project.evaluationNotes}
          </div>
        )}
      </section>

      {/* Live GitHub README Preview */}
      {project.readmeMarkdown && (
        <section className="hud-card rounded-2xl p-6 sm:p-8">
          <div className="mb-5 flex items-center justify-between border-b border-emerald-500/15 pb-3">
            <span className="font-mono-hud text-xs uppercase tracking-widest text-cyan-300">
              Live GitHub README.md
            </span>
            <span className="font-mono-hud text-[11px] text-[#7E9A93]">
              {project.repoName} ({project.defaultBranch})
            </span>
          </div>
          <ReadmeViewer markdown={project.readmeMarkdown} />
        </section>
      )}
    </main>
  );
}
