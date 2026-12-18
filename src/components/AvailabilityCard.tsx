'use client';

import type { ProfileData } from '@/lib/content';
import { SignalBrandMark } from './Navbar';

interface AvailabilityCardProps {
  profile: ProfileData;
}

const TONE_CLASSES: Record<'emerald' | 'cyan' | 'violet' | 'amber', string> = {
  emerald: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200',
  cyan: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200',
  violet: 'border-violet-400/35 bg-violet-500/10 text-violet-200',
  amber: 'border-amber-400/35 bg-amber-500/10 text-amber-200',
};

export function AvailabilityCard({ profile }: AvailabilityCardProps) {
  return (
    <div className="signal-gradient-border shadow-[0_0_40px_-18px_rgba(16,185,129,0.45)]">
      <div className="signal-inner flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-7">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 font-mono-hud text-xs tracking-wider text-emerald-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="font-semibold uppercase">{profile.availabilityBadge}</span>
            <span className="text-[#8EA9A2]">· {profile.availabilityText}</span>
          </div>

          <h2 className="text-xl font-bold tracking-tight text-[#F0FAF7] sm:text-2xl">
            {profile.roleTitle}
          </h2>

          <div className="flex flex-wrap gap-2 pt-1">
            {profile.capabilityPills.map((pill) => (
              <span
                key={pill.label}
                className={`rounded-full border px-3 py-1 font-mono-hud text-xs font-medium ${TONE_CLASSES[pill.tone]}`}
              >
                {pill.label}
              </span>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 flex-row items-center gap-4 border-t border-emerald-500/15 pt-4 sm:flex-col sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
          <div className="scale-125">
            <SignalBrandMark />
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="font-mono-hud text-xs text-[#9BB7B0] transition hover:text-emerald-300"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </div>
  );
}
