'use client';

import type { ProfileData } from '@/lib/content';
import { SignalBrandMark } from './Navbar';

interface AvailabilityCardProps {
  profile: ProfileData;
}

const TONE_CLASSES: Record<'emerald' | 'cyan' | 'violet' | 'amber', string> = {
  emerald: 'border-[#FFB800] bg-[#FFB800]/15 text-[#FFB800]',
  cyan: 'border-[#2D7FF9] bg-[#2D7FF9]/15 text-[#93C5FD]',
  violet: 'border-[#FF3B30] bg-[#FF3B30]/15 text-[#FCA5A5]',
  amber: 'border-[#F6F4EE]/35 bg-white/10 text-[#F6F4EE]',
};

export function AvailabilityCard({ profile }: AvailabilityCardProps) {
  return (
    <div className="signal-gradient-border">
      <div className="signal-inner flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-7">
        <div className="space-y-3">
          <div className="inline-flex flex-wrap items-center gap-2 font-mono-hud text-xs tracking-wider text-[#FFB800]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF3B30] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF3B30]" />
            </span>
            <span className="font-bold uppercase text-white">{profile.availabilityBadge}</span>
            <span className="text-[#9AA3B5]">· {profile.availabilityText}</span>
          </div>

          <h2 className="font-display text-2xl uppercase tracking-wide text-[#F6F4EE] sm:text-3xl">
            {profile.roleTitle}
          </h2>

          <div className="flex flex-wrap gap-2 pt-1">
            {profile.capabilityPills.map((pill) => (
              <span
                key={pill.label}
                className={`rounded-sm border px-2.5 py-1 font-mono-hud text-xs font-bold ${TONE_CLASSES[pill.tone]}`}
              >
                {pill.label}
              </span>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 flex-row items-center gap-4 border-t border-white/15 pt-4 sm:flex-col sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
          <SignalBrandMark />
          <a
            href={`mailto:${profile.email}`}
            className="font-mono-hud text-xs font-bold text-[#D0D5E2] transition hover:text-[#FFB800]"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </div>
  );
}
