'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Github, ShieldAlert } from 'lucide-react';
import type { PortfolioProject } from '@/lib/github';

interface AgentRosterSliderProps {
  projects: PortfolioProject[];
}

interface AgentVisualMeta {
  callsign: string;
  accent: string;
  bgTint: string;
  visorColor: string;
  roleTag: string;
  stats: { label: string; value: number }[];
}

const AGENT_META: Record<string, AgentVisualMeta> = {
  'dristi-ai-adaptation-engine': {
    callsign: 'UNIT 01 // DRISTI-ADAPT',
    accent: '#2D7FF9',
    bgTint: 'from-[#0D1E3B] via-[#121826] to-[#0A0B0F]',
    visorColor: '#38BDF8',
    roleTag: 'CLIMATE STRATEGIST',
    stats: [
      { label: 'GROUNDING', value: 96 },
      { label: 'SPATIAL IQ', value: 94 },
      { label: 'SCHEMA LOCK', value: 98 },
    ],
  },
  'dristi-ai-score-card-engine': {
    callsign: 'UNIT 02 // SCORE-X',
    accent: '#FFB800',
    bgTint: 'from-[#332408] via-[#191612] to-[#0A0B0F]',
    visorColor: '#FFB800',
    roleTag: 'DETERMINISTIC SCORER',
    stats: [
      { label: 'PRECISION', value: 100 },
      { label: 'EXPLAINABILITY', value: 95 },
      { label: 'SPEED', value: 92 },
    ],
  },
  'mail-agent': {
    callsign: 'UNIT 03 // MAIL-BOT',
    accent: '#FF3B30',
    bgTint: 'from-[#3A1112] via-[#1B1216] to-[#0A0B0F]',
    visorColor: '#FF5A52',
    roleTag: 'AUTONOMOUS COURIER',
    stats: [
      { label: 'STATE GRAPH', value: 95 },
      { label: 'SAFETY GATE', value: 99 },
      { label: 'AUTONOMY', value: 91 },
    ],
  },
  docmind: {
    callsign: 'UNIT 04 // DOCMIND',
    accent: '#A855F7',
    bgTint: 'from-[#25133A] via-[#161224] to-[#0A0B0F]',
    visorColor: '#C084FC',
    roleTag: 'ZERO-LANGCHAIN RAG',
    stats: [
      { label: 'RAW FAISS', value: 97 },
      { label: 'PDF PARSING', value: 94 },
      { label: 'CUSTOM CORE', value: 100 },
    ],
  },
};

function AgentCartoonPortrait({
  slug,
  accent,
  visorColor,
  reducedMotion,
}: {
  slug: string;
  accent: string;
  visorColor: string;
  reducedMotion: boolean;
}) {
  return (
    <motion.svg
      viewBox="0 0 260 280"
      className="mx-auto h-64 w-60 drop-shadow-[0_14px_26px_rgba(0,0,0,0.85)] sm:h-72 sm:w-64"
      fill="none"
      animate={reducedMotion ? undefined : { y: [-6, 6, -6] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      {/* Comic halftone burst circle behind character */}
      <circle cx="130" cy="136" r="102" fill={accent} opacity="0.16" />
      <circle cx="130" cy="136" r="96" stroke={accent} strokeWidth="2.5" strokeDasharray="12 8" />

      {/* Antenna / Crown variant per agent */}
      {slug === 'mail-agent' ? (
        <>
          <path d="M98 44 L130 22 L162 44" stroke={accent} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="130" cy="20" r="8" fill="#FFB800" stroke="#0A0B0F" strokeWidth="3" />
        </>
      ) : (
        <>
          <line x1="130" y1="24" x2="130" y2="52" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          <circle cx="130" cy="20" r="9" fill={visorColor} stroke="#0A0B0F" strokeWidth="3" />
        </>
      )}

      {/* Ear comms */}
      <rect x="44" y="84" width="16" height="36" rx="6" fill={accent} stroke="#0A0B0F" strokeWidth="4" />
      <rect x="200" y="84" width="16" height="36" rx="6" fill={accent} stroke="#0A0B0F" strokeWidth="4" />

      {/* Bold comic-inked cartoon head */}
      <rect
        x="56"
        y="48"
        width="148"
        height="100"
        rx="28"
        fill="#F6F4EE"
        stroke="#0A0B0F"
        strokeWidth="5"
      />

      {/* Glossy dark superhero visor */}
      <rect
        x="72"
        y="66"
        width="116"
        height="58"
        rx="18"
        fill="#0D1017"
        stroke={accent}
        strokeWidth="3"
      />

      {/* Expressive glowing cartoon eyes */}
      <motion.rect
        x="92"
        y="82"
        width="22"
        height="22"
        rx="7"
        fill={visorColor}
        animate={reducedMotion ? undefined : { scaleY: [1, 1, 0.12, 1] }}
        transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
        style={{ transformOrigin: '103px 93px' }}
      />
      <motion.rect
        x="146"
        y="82"
        width="22"
        height="22"
        rx="7"
        fill={visorColor}
        animate={reducedMotion ? undefined : { scaleY: [1, 1, 0.12, 1] }}
        transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
        style={{ transformOrigin: '157px 93px' }}
      />
      <circle cx="98" cy="88" r="3.5" fill="#FFFFFF" />
      <circle cx="152" cy="88" r="3.5" fill="#FFFFFF" />

      {/* Confident comic smirk */}
      <path d="M114 132 Q130 142 146 130" stroke="#0A0B0F" strokeWidth="4" strokeLinecap="round" />

      {/* Neck & dispatch jacket shoulders */}
      <rect x="114" y="148" width="32" height="12" fill="#232836" stroke="#0A0B0F" strokeWidth="3" />
      <path
        d="M68 164 C68 156, 192 156, 192 164 L182 232 C180 242, 80 242, 78 232 Z"
        fill="#1B202E"
        stroke="#0A0B0F"
        strokeWidth="5"
      />

      {/* Chest badge */}
      <rect x="94" y="176" width="72" height="36" rx="8" fill={accent} stroke="#0A0B0F" strokeWidth="3.5" />
      <circle cx="114" cy="194" r="6" fill="#F6F4EE" />
      <rect x="126" y="189" width="28" height="4" rx="2" fill="#0A0B0F" />
      <rect x="126" y="197" width="18" height="4" rx="2" fill="#0A0B0F" />

      {/* Waving superhero robot arm */}
      <motion.g
        animate={reducedMotion ? undefined : { rotate: [0, -16, 8, -12, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
        style={{ transformOrigin: '190px 172px' }}
      >
        <path d="M190 172 C214 162, 224 142, 220 124" stroke="#F6F4EE" strokeWidth="16" strokeLinecap="round" />
        <path d="M190 172 C214 162, 224 142, 220 124" stroke="#0A0B0F" strokeWidth="4" strokeLinecap="round" opacity="0.2" />
        <circle cx="220" cy="124" r="10" fill={accent} stroke="#0A0B0F" strokeWidth="3.5" />
      </motion.g>

      {/* Left arm */}
      <path d="M70 174 C50 184, 48 206, 58 220" stroke="#F6F4EE" strokeWidth="16" strokeLinecap="round" />
      <circle cx="58" cy="220" r="10" fill={accent} stroke="#0A0B0F" strokeWidth="3.5" />

      {/* Hover shadow */}
      <ellipse cx="130" cy="260" rx="54" ry="8" fill="#000000" opacity="0.45" />
    </motion.svg>
  );
}

export function AgentRosterSlider({ projects }: AgentRosterSliderProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);

  if (projects.length === 0) return null;

  const activeProject = projects[activeIndex] ?? projects[0];
  const meta = AGENT_META[activeProject.slug] ?? {
    callsign: `UNIT 0${activeIndex + 1} // AI AGENT`,
    accent: '#FFB800',
    bgTint: 'from-[#2A2210] via-[#13161E] to-[#0A0B0F]',
    visorColor: '#FFB800',
    roleTag: activeProject.category.toUpperCase(),
    stats: [
      { label: 'RELIABILITY', value: 96 },
      { label: 'AUTONOMY', value: 93 },
      { label: 'SPEED', value: 95 },
    ],
  };

  const prev = () => setActiveIndex((i) => (i - 1 + projects.length) % projects.length);
  const next = () => setActiveIndex((i) => (i + 1) % projects.length);

  return (
    <section id="flagship" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-sm bg-[#FF3B30] px-2.5 py-1 font-mono-hud text-[11px] font-bold uppercase tracking-widest text-white">
            <ShieldAlert className="h-3.5 w-3.5" />
            ACTIVE AGENT ROSTER
          </span>
          <h2 className="font-display mt-3 text-4xl uppercase tracking-wide text-[#F6F4EE] sm:text-5xl lg:text-6xl">
            MEET THE <span className="text-[#FFB800]">FLAGSHIP SQUAD</span>
          </h2>
        </div>

        {/* Slider controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous AI agent"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-[#F6F4EE]/25 bg-[#13161E] text-white transition hover:border-[#FFB800] hover:bg-[#FFB800] hover:text-[#0A0B0F]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="min-w-[68px] text-center font-mono-hud text-xs font-bold text-[#9AA3B5]">
            0{activeIndex + 1} / 0{projects.length}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next AI agent"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-[#F6F4EE]/25 bg-[#13161E] text-white transition hover:border-[#FFB800] hover:bg-[#FFB800] hover:text-[#0A0B0F]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Character Roster Tabs */}
      <div className="mb-5 flex flex-wrap gap-2">
        {projects.map((proj, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={proj.slug}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-md border-2 px-3.5 py-1.5 font-mono-hud text-xs font-bold uppercase transition ${
                isCurrent
                  ? 'border-[#FFB800] bg-[#FFB800] text-[#0A0B0F] shadow-[3px_3px_0_#000]'
                  : 'border-white/15 bg-[#13161E] text-[#9AA3B5] hover:border-white/40 hover:text-white'
              }`}
            >
              0{idx + 1}. {proj.displayTitle.split(' ')[0]}
            </button>
          );
        })}
      </div>

      {/* Main AdHoc-Style Character Showcase Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.slug}
          initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, x: -24 }}
          transition={{ duration: 0.3 }}
          className={`dispatch-panel overflow-hidden rounded-2xl bg-gradient-to-br ${meta.bgTint} p-6 sm:p-9`}
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left: Cartoon Agent Character Portrait */}
            <div className="flex flex-col items-center lg:col-span-5">
              <span
                className="mb-3 rounded-sm px-3 py-1 font-mono-hud text-[11px] font-bold uppercase tracking-widest text-[#0A0B0F]"
                style={{ backgroundColor: meta.accent }}
              >
                {meta.callsign}
              </span>
              <AgentCartoonPortrait
                slug={activeProject.slug}
                accent={meta.accent}
                visorColor={meta.visorColor}
                reducedMotion={prefersReducedMotion}
              />
            </div>

            {/* Right: Agent Dossier, Power Stats & Launch Actions */}
            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 font-mono-hud text-xs">
                <span className="rounded-sm border border-white/20 bg-black/40 px-2.5 py-1 font-bold text-[#FFB800]">
                  {meta.roleTag}
                </span>
                <span className="text-[#9AA3B5]">{activeProject.category}</span>
              </div>

              <h3 className="font-display text-3xl uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
                {activeProject.displayTitle}
              </h3>

              <p className="text-base leading-relaxed text-[#D0D5E2]">
                {activeProject.oneLiner}
              </p>

              {/* Agent Power Stat Bars */}
              <div className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-black/45 p-4 sm:grid-cols-3">
                {meta.stats.map((stat) => (
                  <div key={stat.label} className="space-y-1.5">
                    <div className="flex items-center justify-between font-mono-hud text-[10px] font-bold tracking-wider text-[#9AA3B5]">
                      <span>{stat.label}</span>
                      <span className="text-white">{stat.value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={prefersReducedMotion ? false : { width: 0 }}
                        animate={{ width: `${stat.value}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: meta.accent }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Stack pills */}
              <div className="flex flex-wrap gap-1.5">
                {activeProject.modelsAndStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-sm border border-white/15 bg-black/40 px-2.5 py-1 font-mono-hud text-xs text-[#E4E7F0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="inline-flex items-center gap-2 rounded-md border-2 border-[#0A0B0F] bg-[#FFB800] px-5 py-2.5 font-mono-hud text-xs font-bold uppercase tracking-wider text-[#0A0B0F] shadow-[4px_4px_0_#000] transition hover:brightness-110"
                >
                  Open Case File
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border-2 border-white/20 bg-black/50 px-4 py-2.5 font-mono-hud text-xs font-bold uppercase text-white transition hover:border-white"
                  >
                    <Github className="h-4 w-4" />
                    Source
                  </a>
                )}
                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border-2 border-[#2D7FF9] bg-[#2D7FF9]/20 px-4 py-2.5 font-mono-hud text-xs font-bold uppercase text-[#93C5FD] transition hover:bg-[#2D7FF9] hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
