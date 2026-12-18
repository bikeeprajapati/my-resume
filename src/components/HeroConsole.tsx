'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, ArrowRight, Cpu, FileText, GitBranch, Github, Terminal } from 'lucide-react';
import type { ProfileData } from '@/lib/content';
import type { LiveProfileTelemetry } from '@/lib/github';
import type { HfSpaceStatus } from '@/lib/huggingface';
import { AvailabilityCard } from './AvailabilityCard';
import { PipelineVisualizer } from './PipelineVisualizer';
import { RoboticCore } from './RoboticCore';
import { SignalWaveform } from './SignalWaveform';

interface HeroConsoleProps {
  profile: ProfileData;
  telemetry: LiveProfileTelemetry;
  hfStatus: HfSpaceStatus;
}

function getHfBadgeStyle(status: HfSpaceStatus): { dot: string; label: string } {
  switch (status) {
    case 'RUNNING':
      return { dot: 'bg-[#00FF9D] shadow-[0_0_10px_#00FF9D]', label: 'HF Space Running' };
    case 'BUILDING':
      return { dot: 'bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]', label: 'HF Space Building' };
    case 'SLEEPING':
      return { dot: 'bg-amber-400', label: 'HF Space Sleeping' };
    case 'PAUSED':
      return { dot: 'bg-zinc-400', label: 'HF Space Paused' };
    default:
      return { dot: 'bg-[#00FF9D]/80', label: 'HF Space Ready' };
  }
}

export function HeroConsole({ profile, telemetry, hfStatus }: HeroConsoleProps) {
  const prefersReducedMotion = useReducedMotion();
  const hfBadge = getHfBadgeStyle(hfStatus);

  return (
    <section id="overview" className="mx-auto max-w-6xl space-y-6 px-4 pb-14 pt-8 sm:px-6 sm:pt-12">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="cyber-cut relative overflow-hidden border border-[#00F0FF]/30 bg-gradient-to-br from-[#041118] via-[#071A24] to-[#0B1124] p-6 shadow-[0_0_80px_-24px_rgba(0,240,255,0.45)] sm:p-9"
      >
        {/* Top laser accent bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00FF9D] via-[#00F0FF] to-[#A855F7]"
        />

        {/* HUD Top Telemetry Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#00F0FF]/15 pb-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00FF9D]/45 bg-[#00FF9D]/10 px-3.5 py-1 font-mono-hud text-xs uppercase tracking-[0.18em] text-[#00FF9D] shadow-[0_0_20px_-6px_rgba(0,255,157,0.65)]">
              <span className="h-2 w-2 rounded-full bg-[#00FF9D] animate-pulse" />
              BUILDING AI
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-hud text-[11px] text-[#7EA8B6]">
              <Terminal className="h-3.5 w-3.5 text-[#00F0FF]" />
              SYS.ID // 28SOFTWARES.AI
            </span>
          </div>

          <PipelineVisualizer nodes={profile.pipelineNodes} />
        </div>

        {/* Main Hero Grid: Left Copy + Right Animated Robotic Neural Core */}
        <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="font-mono-hud text-xs uppercase tracking-[0.22em] text-[#00F0FF]">
              Autonomous Systems · Hybrid RAG · FastAPI
            </div>
            <h1 className="neon-text-glow bg-gradient-to-r from-white via-[#D8FBFF] to-[#00FF9D] bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
            <p className="font-mono-hud text-sm text-[#00F0FF] sm:text-base">
              {profile.headline}
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-[#9EC3CE] sm:text-lg">
              {profile.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="#flagship"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00FF9D] via-[#00F0FF] to-[#38BDF8] px-5 py-2.5 text-sm font-bold text-[#031015] shadow-[0_0_28px_-6px_rgba(0,240,255,0.7)] transition hover:brightness-110"
              >
                Explore AI Systems
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#00F0FF]/40 bg-[#061822]/85 px-4 py-2.5 text-sm font-medium text-[#EAFCFF] transition hover:border-[#00FF9D] hover:text-[#00FF9D]"
              >
                <FileText className="h-4 w-4 text-[#00F0FF]" />
                View Résumé
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#A855F7]/35 bg-[#0A1324]/75 px-4 py-2.5 text-sm font-medium text-[#D8C6FF] transition hover:border-[#A855F7] hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <RoboticCore />
          </div>
        </div>

        {/* Bottom Animated Signal Waveform */}
        <div className="mt-8 border-t border-[#00F0FF]/15 pt-4">
          <SignalWaveform />
        </div>
      </motion.div>

      <AvailabilityCard profile={profile} />

      {/* Live Telemetry Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="hud-card flex items-center justify-between rounded-xl px-4 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <GitBranch className="h-4 w-4 shrink-0 text-[#00FF9D]" />
            <div className="min-w-0">
              <div className="font-mono-hud text-[10px] uppercase tracking-widest text-[#7EA8B6]">
                Currently Building
              </div>
              {telemetry.currentlyBuildingRepo ? (
                <a
                  href={telemetry.currentlyBuildingRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate font-mono-hud text-xs font-medium text-[#00FF9D] hover:text-[#00F0FF]"
                >
                  {telemetry.currentlyBuildingRepo.name}
                </a>
              ) : (
                <span className="font-mono-hud text-xs text-[#9EC3CE]">Active development</span>
              )}
            </div>
          </div>
          <span className="rounded border border-[#00FF9D]/30 bg-[#00FF9D]/10 px-1.5 py-0.5 font-mono-hud text-[10px] text-[#00FF9D]">
            LIVE
          </span>
        </div>

        <div className="hud-card flex items-center justify-between rounded-xl px-4 py-3.5">
          <div className="flex items-center gap-3">
            <Cpu className="h-4 w-4 shrink-0 text-[#00F0FF]" />
            <div>
              <div className="font-mono-hud text-[10px] uppercase tracking-widest text-[#7EA8B6]">
                Hugging Face Demo
              </div>
              <a
                href={`https://huggingface.co/spaces/${profile.primaryHfSpaceId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-hud text-xs font-medium text-[#00F0FF] hover:text-[#00FF9D]"
              >
                <span className={`h-2 w-2 rounded-full ${hfBadge.dot}`} />
                {hfBadge.label}
              </a>
            </div>
          </div>
          <span className="font-mono-hud text-[10px] text-[#7EA8B6]">{profile.huggingFaceUsername}</span>
        </div>

        <div className="hud-card flex items-center justify-between rounded-xl px-4 py-3.5">
          <div className="flex items-center gap-3">
            <Activity className="h-4 w-4 shrink-0 text-[#A855F7]" />
            <div>
              <div className="font-mono-hud text-[10px] uppercase tracking-widest text-[#7EA8B6]">
                GitHub Telemetry
              </div>
              <div className="font-mono-hud text-xs font-medium text-[#EAFCFF]">
                {telemetry.publicRepos} Public Repos · {telemetry.location}
              </div>
            </div>
          </div>
          <span className="rounded border border-[#A855F7]/30 bg-[#A855F7]/10 px-1.5 py-0.5 font-mono-hud text-[10px] text-[#D8B4FE]">
            {telemetry.fromFallback ? 'CACHED' : 'SYNCED'}
          </span>
        </div>
      </div>
    </section>
  );
}
