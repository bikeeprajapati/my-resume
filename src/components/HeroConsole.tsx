'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, ArrowRight, Cpu, FileText, GitBranch, Github, Zap } from 'lucide-react';
import type { ProfileData } from '@/lib/content';
import type { LiveProfileTelemetry } from '@/lib/github';
import type { HfSpaceStatus } from '@/lib/huggingface';
import { AvailabilityCard } from './AvailabilityCard';
import { PipelineVisualizer } from './PipelineVisualizer';

interface HeroConsoleProps {
  profile: ProfileData;
  telemetry: LiveProfileTelemetry;
  hfStatus: HfSpaceStatus;
}

function getHfBadgeStyle(status: HfSpaceStatus): { dot: string; label: string } {
  switch (status) {
    case 'RUNNING':
      return { dot: 'bg-[#22C55E]', label: 'HF Space Running' };
    case 'BUILDING':
      return { dot: 'bg-[#2D7FF9]', label: 'HF Space Building' };
    case 'SLEEPING':
      return { dot: 'bg-[#FFB800]', label: 'HF Space Sleeping' };
    case 'PAUSED':
      return { dot: 'bg-zinc-400', label: 'HF Space Paused' };
    default:
      return { dot: 'bg-[#FFB800]', label: 'HF Space Ready' };
  }
}

export function HeroConsole({ profile, telemetry, hfStatus }: HeroConsoleProps) {
  const prefersReducedMotion = useReducedMotion();
  const hfBadge = getHfBadgeStyle(hfStatus);

  return (
    <section id="overview" className="mx-auto max-w-6xl space-y-6 px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      {/* Bold AdHoc-Style Cinematic Title Card */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="dispatch-panel relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#141926] via-[#0F121A] to-[#1A1014] p-6 sm:p-10"
      >
        {/* Top alert strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-white/10 pb-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-sm bg-[#FF3B30] px-3 py-1 font-mono-hud text-xs font-bold uppercase tracking-widest text-white shadow-[3px_3px_0_#000]">
              <Zap className="h-3.5 w-3.5" />
              BUILDING AI
            </span>
            <span className="font-mono-hud text-xs font-bold uppercase tracking-wider text-[#FFB800]">
              BIKEEPRAJAPATI.COM.NP // DISPATCH HQ
            </span>
          </div>

          <PipelineVisualizer nodes={profile.pipelineNodes} />
        </div>

        {/* Giant Graphic-Novel Display Title */}
        <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <h1 className="font-display text-6xl uppercase leading-[0.92] tracking-wide text-[#F6F4EE] sm:text-7xl lg:text-8xl">
              {profile.name}
              <span className="block text-[#FFB800]">AI DISPATCHER.</span>
            </h1>

            <p className="font-mono-hud text-sm font-bold text-[#93C5FD] sm:text-base">
              {profile.headline}
            </p>

            <p className="max-w-2xl text-base leading-relaxed text-[#CBD2E0] sm:text-lg">
              {profile.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="#flagship"
                className="inline-flex items-center gap-2 rounded-md border-2 border-[#0A0B0F] bg-[#FFB800] px-6 py-3 font-mono-hud text-xs font-bold uppercase tracking-wider text-[#0A0B0F] shadow-[4px_4px_0_#000] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#000]"
              >
                Meet the AI Squad
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border-2 border-[#F6F4EE]/30 bg-[#13161E] px-5 py-3 font-mono-hud text-xs font-bold uppercase tracking-wider text-white shadow-[4px_4px_0_#000] transition hover:border-[#FFB800] hover:text-[#FFB800]"
              >
                <FileText className="h-4 w-4 text-[#FF3B30]" />
                View Résumé
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border-2 border-[#2D7FF9]/50 bg-[#2D7FF9]/15 px-5 py-3 font-mono-hud text-xs font-bold uppercase tracking-wider text-[#93C5FD] transition hover:bg-[#2D7FF9] hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Right Live Dispatch Status Box */}
          <div className="space-y-3 rounded-xl border-2 border-white/15 bg-black/50 p-4 font-mono-hud text-xs lg:col-span-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] font-bold uppercase tracking-widest text-[#FFB800]">
              <span>LIVE TELEMETRY</span>
              <span className="text-[#FF3B30]">● REC</span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[#9AA3B5]">
                <GitBranch className="h-3.5 w-3.5 text-[#FFB800]" />
                Building
              </span>
              {telemetry.currentlyBuildingRepo ? (
                <a
                  href={telemetry.currentlyBuildingRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="max-w-[170px] truncate font-bold text-white hover:text-[#FFB800]"
                >
                  {telemetry.currentlyBuildingRepo.name}
                </a>
              ) : (
                <span className="font-bold text-white">Active</span>
              )}
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[#9AA3B5]">
                <Cpu className="h-3.5 w-3.5 text-[#2D7FF9]" />
                HF Space
              </span>
              <a
                href={`https://huggingface.co/spaces/${profile.primaryHfSpaceId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-[#93C5FD] hover:text-white"
              >
                <span className={`h-2 w-2 rounded-full ${hfBadge.dot}`} />
                {hfBadge.label}
              </a>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[#9AA3B5]">
                <Activity className="h-3.5 w-3.5 text-[#FF3B30]" />
                Repos
              </span>
              <span className="font-bold text-white">
                {telemetry.publicRepos} Public · {telemetry.fromFallback ? 'CACHED' : 'LIVE'}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      <AvailabilityCard profile={profile} />
    </section>
  );
}
