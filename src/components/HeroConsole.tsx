'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, ArrowDown, ArrowRight, Cpu, FileText, GitBranch, Github, Zap } from 'lucide-react';
import type { ProfileData } from '@/lib/content';
import type { LiveProfileTelemetry } from '@/lib/github';
import type { HfSpaceStatus } from '@/lib/huggingface';
import { AvailabilityCard } from './AvailabilityCard';
import { HeroVfxCanvas } from './HeroVfxCanvas';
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
      return { dot: 'bg-[#F5C542]', label: 'HF Space Sleeping' };
    case 'PAUSED':
      return { dot: 'bg-zinc-400', label: 'HF Space Paused' };
    default:
      return { dot: 'bg-[#F5C542]', label: 'HF Space Ready' };
  }
}

/** AdHoc-style plastic model-kit sprue-frame logo badge */
function SprueLogoBadge() {
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        viewBox="0 0 340 108"
        className="h-16 w-auto drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)] sm:h-20 md:h-24"
        fill="none"
        aria-hidden="true"
      >
        {/* Outer yellow sprue frame with inner connector tabs */}
        <rect
          x="6"
          y="6"
          width="328"
          height="96"
          rx="10"
          stroke="#F5C542"
          strokeWidth="5"
        />
        {/* Model-kit connector tabs */}
        <line x1="6" y1="54" x2="26" y2="54" stroke="#F5C542" strokeWidth="4" />
        <line x1="314" y1="54" x2="334" y2="54" stroke="#F5C542" strokeWidth="4" />
        <line x1="112" y1="6" x2="112" y2="18" stroke="#F5C542" strokeWidth="4" />
        <line x1="228" y1="6" x2="228" y2="18" stroke="#F5C542" strokeWidth="4" />
        <line x1="170" y1="90" x2="170" y2="102" stroke="#F5C542" strokeWidth="4" />
      </svg>
      <span className="font-display pointer-events-none absolute text-5xl uppercase tracking-[0.14em] text-[#F5C542] drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] sm:text-6xl md:text-7xl">
        BIKEE
      </span>
    </div>
  );
}

export function HeroConsole({ profile, telemetry, hfStatus }: HeroConsoleProps) {
  const prefersReducedMotion = useReducedMotion();
  const hfBadge = getHfBadgeStyle(hfStatus);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (el && el.readyState >= 2) {
      setVideoReady(true);
    }
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const nx = (event.clientX / window.innerWidth - 0.5) * -18;
    const ny = (event.clientY / window.innerHeight - 0.5) * -12;
    setParallax({ x: nx, y: ny });
  };

  return (
    <section id="overview" className="relative">
      {/* FULL-VIEWPORT 100vh CINEMATIC ANIMATED HERO SCENE (AdHoc Studio style) */}
      <div
        onMouseMove={handleMouseMove}
        className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0A0B0F]"
      >
        {/* Animated cel-shaded backdrop with lively camera sway + mapped scene lights + optional /hero.mp4 */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { x: parallax.x, y: parallax.y }}
          transition={{ type: 'spring', stiffness: 55, damping: 18 }}
          className="pointer-events-none absolute -inset-8"
        >
          <div
            className={`animate-ken-burns relative h-full w-full transition-opacity duration-700 ${
              videoReady ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {/* Base 2D cel-shaded scene */}
            <div
              className="h-full w-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: "url('/hero-scene.jpg')" }}
            />

            {/* Mapped live light pulses synced to the exact robots, drones, and workshop tubes */}
            {/* 1. Cobalt drone plasma thrusters (upper right) */}
            <div
              aria-hidden="true"
              className="animate-glow-pulse absolute left-[65%] top-[33%] h-32 w-32 rounded-full bg-[#38BDF8]/45 blur-2xl mix-blend-screen"
            />
            {/* 2. White hovering AI orb beside Bikee */}
            <div
              aria-hidden="true"
              className="animate-glow-pulse absolute left-[57%] top-[51%] h-24 w-24 rounded-full bg-[#FFF8DB]/55 blur-xl mix-blend-screen"
              style={{ animationDelay: '0.7s' }}
            />
            {/* 3. Green robot's glowing tablet screen (lower left) */}
            <div
              aria-hidden="true"
              className="animate-glow-pulse absolute left-[17%] top-[62%] h-36 w-36 rounded-full bg-[#4ADE80]/35 blur-2xl mix-blend-screen"
              style={{ animationDelay: '1.2s' }}
            />
            {/* 4. Overhead warm & cool workshop fluorescent tube flicker */}
            <div
              aria-hidden="true"
              className="animate-tube-flicker absolute left-[2%] top-[24%] h-28 w-44 rounded-full bg-[#FFB800]/35 blur-3xl mix-blend-screen"
            />
            <div
              aria-hidden="true"
              className="animate-tube-flicker absolute right-[2%] top-[24%] h-28 w-44 rounded-full bg-[#38BDF8]/35 blur-3xl mix-blend-screen"
              style={{ animationDelay: '2.1s' }}
            />
          </div>

          {/* Automatic looping video overlay when public/hero.mp4 is present */}
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster="/hero-scene.jpg"
            aria-hidden="true"
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>
        </motion.div>

        {/* Live 60fps floating workshop dust motes & plasma sparks */}
        <HeroVfxCanvas />

        {/* Subtle animated film grain + cinematic edge vignettes */}
        <div aria-hidden="true" className="animate-film-grain pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,11,15,0.72)_0%,rgba(10,11,15,0.12)_28%,rgba(10,11,15,0.15)_62%,rgba(10,11,15,0.96)_100%)]"
        />

        {/* Top-Center Floating Yellow Sprue Logo (positioned right above the protagonist's head) */}
        <div className="relative z-10 flex flex-col items-center px-4 pt-20 text-center sm:pt-24">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <SprueLogoBadge />
          </motion.div>
        </div>

        {/* Bottom Cinematic Overlay Bar */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-8 pt-40 sm:px-6 sm:pb-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#FF3B30] px-2.5 py-1 font-mono-hud text-[11px] font-bold uppercase tracking-widest text-white shadow-[3px_3px_0_#000]">
                  <Zap className="h-3 w-3" />
                  BUILDING AI
                </span>
                <span className="font-mono-hud text-xs font-semibold text-[#F5C542]">
                  {profile.headline}
                </span>
              </div>

              <h1 className="font-display text-4xl uppercase tracking-wide text-[#F6F4EE] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-6xl">
                {profile.name}
              </h1>

              <PipelineVisualizer nodes={profile.pipelineNodes} />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="#flagship"
                className="inline-flex items-center gap-2 rounded-md border-2 border-[#0A0B0F] bg-[#F5C542] px-5 py-2.5 font-mono-hud text-xs font-bold uppercase tracking-wider text-[#0A0B0F] shadow-[4px_4px_0_#000] transition hover:brightness-110"
              >
                Meet the AI Squad
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border-2 border-[#F5C542]/60 bg-black/70 px-4 py-2.5 font-mono-hud text-xs font-bold uppercase text-[#F5C542] backdrop-blur transition hover:bg-[#F5C542] hover:text-[#0A0B0F]"
              >
                <FileText className="h-4 w-4" />
                Résumé
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border-2 border-white/25 bg-black/70 px-4 py-2.5 font-mono-hud text-xs font-bold uppercase text-white backdrop-blur transition hover:border-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href="#telemetry"
              className="inline-flex items-center gap-1.5 font-mono-hud text-[10px] font-bold uppercase tracking-[0.25em] text-[#F5C542]/80 transition hover:text-white"
            >
              SCROLL TO DISPATCH
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </div>

      {/* Live Telemetry & Availability Card directly below the cinematic 100vh opening */}
      <div id="telemetry" className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="dispatch-panel flex items-center justify-between rounded-xl px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <GitBranch className="h-4 w-4 shrink-0 text-[#F5C542]" />
              <div className="min-w-0">
                <div className="font-mono-hud text-[10px] font-bold uppercase tracking-widest text-[#9AA3B5]">
                  Currently Building
                </div>
                {telemetry.currentlyBuildingRepo ? (
                  <a
                    href={telemetry.currentlyBuildingRepo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block truncate font-mono-hud text-xs font-bold text-white hover:text-[#F5C542]"
                  >
                    {telemetry.currentlyBuildingRepo.name}
                  </a>
                ) : (
                  <span className="font-mono-hud text-xs text-white">Active</span>
                )}
              </div>
            </div>
            <span className="rounded-sm bg-[#FF3B30] px-1.5 py-0.5 font-mono-hud text-[10px] font-bold text-white">
              LIVE
            </span>
          </div>

          <div className="dispatch-panel flex items-center justify-between rounded-xl px-4 py-3.5">
            <div className="flex items-center gap-3">
              <Cpu className="h-4 w-4 shrink-0 text-[#2D7FF9]" />
              <div>
                <div className="font-mono-hud text-[10px] font-bold uppercase tracking-widest text-[#9AA3B5]">
                  Hugging Face Demo
                </div>
                <a
                  href={`https://huggingface.co/spaces/${profile.primaryHfSpaceId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-hud text-xs font-bold text-[#93C5FD] hover:text-white"
                >
                  <span className={`h-2 w-2 rounded-full ${hfBadge.dot}`} />
                  {hfBadge.label}
                </a>
              </div>
            </div>
            <span className="font-mono-hud text-[10px] text-[#9AA3B5]">{profile.huggingFaceUsername}</span>
          </div>

          <div className="dispatch-panel flex items-center justify-between rounded-xl px-4 py-3.5">
            <div className="flex items-center gap-3">
              <Activity className="h-4 w-4 shrink-0 text-[#FF3B30]" />
              <div>
                <div className="font-mono-hud text-[10px] font-bold uppercase tracking-widest text-[#9AA3B5]">
                  GitHub Telemetry
                </div>
                <div className="font-mono-hud text-xs font-bold text-white">
                  {telemetry.publicRepos} Public Repos · {telemetry.location}
                </div>
              </div>
            </div>
            <span className="rounded-sm border border-[#F5C542]/40 px-1.5 py-0.5 font-mono-hud text-[10px] font-bold text-[#F5C542]">
              {telemetry.fromFallback ? 'CACHED' : 'SYNCED'}
            </span>
          </div>
        </div>

        <AvailabilityCard profile={profile} />
      </div>
    </section>
  );
}
