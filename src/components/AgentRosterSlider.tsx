'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Layers,
  Lock,
} from 'lucide-react';
import type { PortfolioProject } from '@/lib/github';

interface AgentRosterSliderProps {
  projects: PortfolioProject[];
}

export function AgentRosterSlider({ projects }: AgentRosterSliderProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);

  if (projects.length === 0) return null;

  const activeProject = projects[activeIndex] ?? projects[0];
  const prev = () => setActiveIndex((i) => (i - 1 + projects.length) % projects.length);
  const next = () => setActiveIndex((i) => (i + 1) % projects.length);

  return (
    <section id="flagship" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono-hud text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C542]">
            01 // Selected Work
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Flagship AI Systems
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous flagship project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#13161E] text-white transition hover:border-[#F5C542] hover:text-[#F5C542]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="min-w-[60px] text-center font-mono-hud text-xs text-[#9AA3B5]">
            0{activeIndex + 1} / 0{projects.length}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next flagship project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#13161E] text-white transition hover:border-[#F5C542] hover:text-[#F5C542]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Project Selector Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {projects.map((proj, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={proj.slug}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-lg border px-3.5 py-2 font-mono-hud text-xs font-medium transition ${
                isCurrent
                  ? 'border-[#F5C542] bg-[#F5C542]/15 text-[#F5C542]'
                  : 'border-white/10 bg-[#13161E] text-[#9AA3B5] hover:border-white/30 hover:text-white'
              }`}
            >
              0{idx + 1}. {proj.displayTitle}
            </button>
          );
        })}
      </div>

      {/* Architecture-Focused Showcase Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.slug}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl border border-white/12 bg-[#11141C]/95 p-6 shadow-2xl sm:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: System Overview, Trade-offs & Actions */}
            <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 font-mono-hud text-xs">
                  <span className="rounded-full border border-[#F5C542]/35 bg-[#F5C542]/10 px-3 py-0.5 text-[#F5C542]">
                    {activeProject.category}
                  </span>
                  <span className="text-[#9AA3B5]">
                    {activeProject.isPrivate
                      ? 'Private production system'
                      : activeProject.isLiveSynced
                        ? 'Live synced from GitHub'
                        : 'Curated system'}
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {activeProject.displayTitle}
                </h3>

                <p className="text-base leading-relaxed text-[#D0D5E2]">
                  {activeProject.oneLiner}
                </p>

                <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <div className="font-mono-hud text-[11px] font-semibold uppercase tracking-wider text-[#9AA3B5]">
                    Problem Statement
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#CBD2E0]">
                    {activeProject.problemStatement}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="font-mono-hud text-[11px] font-semibold uppercase tracking-wider text-[#9AA3B5]">
                    Key Engineering Decisions
                  </div>
                  <ul className="space-y-2 text-sm text-[#CBD2E0]">
                    {activeProject.engineeringTradeoffs.map((decision) => (
                      <li key={decision} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C542]" />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeProject.modelsAndStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-hud text-xs text-[#E4E7F0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F5C542] px-5 py-2.5 text-sm font-semibold text-[#0A0B0F] transition hover:brightness-110"
                >
                  {activeProject.isPrivate ? 'Architecture Overview' : 'Architecture and README'}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                {activeProject.isPrivate ? (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-mono-hud text-xs text-[#9AA3B5]">
                    <Lock className="h-3.5 w-3.5 text-[#F5C542]" />
                    Private Repository
                  </span>
                ) : (
                  activeProject.repoUrl && (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition hover:border-white/40"
                    >
                      <Github className="h-4 w-4" />
                      Source Code
                    </a>
                  )
                )}
                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#2D7FF9]/40 bg-[#2D7FF9]/15 px-4 py-2.5 text-sm font-medium text-[#93C5FD] transition hover:bg-[#2D7FF9] hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>

            {/* Right: Clean Vertical Architecture Pipeline */}
            <div className="rounded-xl border border-white/10 bg-[#0B0D13] p-5 lg:col-span-5">
              <div className="mb-4 flex items-center gap-2 font-mono-hud text-xs font-semibold uppercase tracking-wider text-[#F5C542]">
                <Layers className="h-4 w-4" />
                System Pipeline
              </div>

              <div className="relative space-y-4 border-l border-white/15 pl-5">
                {activeProject.architectureSteps.map((step, index) => (
                  <div key={step.stage} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#F5C542]"
                    />
                    <div className="font-mono-hud text-[10px] uppercase tracking-widest text-[#9AA3B5]">
                      Stage 0{index + 1}
                    </div>
                    <h4 className="mt-0.5 text-sm font-semibold text-white">{step.stage}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#9AA3B5]">{step.detail}</p>
                  </div>
                ))}
              </div>

              {activeProject.evaluationNotes && (
                <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.03] p-3.5 text-xs leading-relaxed text-[#CBD2E0]">
                  <span className="font-mono-hud font-semibold uppercase tracking-wider text-[#F5C542]">
                    Evaluation:{' '}
                  </span>
                  {activeProject.evaluationNotes}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
