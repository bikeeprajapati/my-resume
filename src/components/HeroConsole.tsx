'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, ArrowRight, Cpu, FileText, GitBranch, Github } from 'lucide-react';
import type { ProfileData } from '@/lib/content';
import type { LiveProfileTelemetry } from '@/lib/github';
import type { HfSpaceStatus } from '@/lib/huggingface';
import { AvailabilityCard } from './AvailabilityCard';
import { PipelineVisualizer } from './PipelineVisualizer';
import { SignalWaveform } from './SignalWaveform';

interface HeroConsoleProps {
  profile: ProfileData;
  telemetry: LiveProfileTelemetry;
  hfStatus: HfSpaceStatus;
}

function getHfBadgeStyle(status: HfSpaceStatus): { dot: string; label: string } {
  switch (status) {
    case 'RUNNING':
      return { dot: 'bg-emerald-400', label: 'HF Space Running' };
    case 'BUILDING':
      return { dot: 'bg-cyan-400', label: 'HF Space Building' };
    case 'SLEEPING':
      return { dot: 'bg-amber-400', label: 'HF Space Sleeping' };
    case 'PAUSED':
      return { dot: 'bg-zinc-400', label: 'HF Space Paused' };
    default:
      return { dot: 'bg-emerald-400/60', label: 'HF Space Ready' };
  }
}

export function HeroConsole({ profile, telemetry, hfStatus }: HeroConsoleProps) {
  const prefersReducedMotion = useReducedMotion();
  const hfBadge = getHfBadgeStyle(hfStatus);

  return (
    <section id="overview" className="mx-auto max-w-6xl space-y-6 px-4 pb-14 pt-8 sm:px-6 sm:pt-12">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#061812] via-[#08201B] to-[#0B1726] p-6 shadow-[0_24px_70px_-24px_rgba(6,182,212,0.35)] sm:p-9"
      >
        {/* Subtle robotic corner brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-emerald-400/50"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-cyan-400/50"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-emerald-400/50"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-violet-400/50"
        />

        <div className="flex flex-col justify-between gap-4 border-b border-emerald-500/15 pb-5 lg:flex-row lg:items-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono-hud text-xs uppercase tracking-widest text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            BUILDING AI
          </div>

          <PipelineVisualizer nodes={profile.pipelineNodes} />
        </div>

        <div className="mt-7 max-w-3xl space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="font-mono-hud text-sm text-cyan-300 sm:text-base">
            {profile.headline}
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-[#A7C2BC] sm:text-lg">
            {profile.bio}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="#flagship"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#04120E] transition hover:brightness-110"
          >
            Explore AI Systems
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-[#081713]/80 px-4 py-2.5 text-sm font-medium text-[#E6F4F1] transition hover:border-cyan-400/60 hover:text-cyan-200"
          >
            <FileText className="h-4 w-4 text-emerald-400" />
            View Résumé
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-[#081713]/60 px-4 py-2.5 text-sm font-medium text-[#C2DBD5] transition hover:border-violet-400/50 hover:text-violet-200"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>

        <div className="mt-8 border-t border-emerald-500/15 pt-4">
          <SignalWaveform />
        </div>
      </motion.div>

      <AvailabilityCard profile={profile} />

      {/* Live Telemetry Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="hud-card flex items-center justify-between rounded-xl px-4 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <GitBranch className="h-4 w-4 shrink-0 text-emerald-400" />
            <div className="min-w-0">
              <div className="font-mono-hud text-[10px] uppercase tracking-widest text-[#7E9A93]">
                Currently Building
              </div>
              {telemetry.currentlyBuildingRepo ? (
                <a
                  href={telemetry.currentlyBuildingRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate font-mono-hud text-xs font-medium text-emerald-200 hover:text-cyan-300"
                >
                  {telemetry.currentlyBuildingRepo.name}
                </a>
              ) : (
                <span className="font-mono-hud text-xs text-[#A7C2BC]">Active development</span>
              )}
            </div>
          </div>
          <span className="font-mono-hud text-[10px] text-emerald-400/80">LIVE</span>
        </div>

        <div className="hud-card flex items-center justify-between rounded-xl px-4 py-3.5">
          <div className="flex items-center gap-3">
            <Cpu className="h-4 w-4 shrink-0 text-cyan-400" />
            <div>
              <div className="font-mono-hud text-[10px] uppercase tracking-widest text-[#7E9A93]">
                Hugging Face Demo
              </div>
              <a
                href={`https://huggingface.co/spaces/${profile.primaryHfSpaceId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-hud text-xs font-medium text-cyan-200 hover:text-emerald-300"
              >
                <span className={`h-2 w-2 rounded-full ${hfBadge.dot}`} />
                {hfBadge.label}
              </a>
            </div>
          </div>
          <span className="font-mono-hud text-[10px] text-[#7E9A93]">{profile.huggingFaceUsername}</span>
        </div>

        <div className="hud-card flex items-center justify-between rounded-xl px-4 py-3.5">
          <div className="flex items-center gap-3">
            <Activity className="h-4 w-4 shrink-0 text-violet-400" />
            <div>
              <div className="font-mono-hud text-[10px] uppercase tracking-widest text-[#7E9A93]">
                GitHub Telemetry
              </div>
              <div className="font-mono-hud text-xs font-medium text-[#E6F4F1]">
                {telemetry.publicRepos} Public Repos · {telemetry.location}
              </div>
            </div>
          </div>
          <span className="font-mono-hud text-[10px] text-violet-300">
            {telemetry.fromFallback ? 'CACHED' : 'SYNCED'}
          </span>
        </div>
      </div>
    </section>
  );
}
