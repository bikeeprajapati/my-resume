import { Download, ExternalLink, FileText } from 'lucide-react';
import type { ProfileData } from '@/lib/content';

interface ResumeSectionProps {
  profile: ProfileData;
}

export function ResumeSection({ profile }: ResumeSectionProps) {
  return (
    <section id="resume" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="dispatch-panel flex flex-col items-start justify-between gap-6 rounded-xl p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 rounded-sm bg-[#FFB800] px-2.5 py-0.5 font-mono-hud text-[11px] font-bold uppercase tracking-widest text-[#0A0B0F]">
            <FileText className="h-3.5 w-3.5" />
            OFFICIAL DOSSIER
          </span>
          <h2 className="font-display text-3xl uppercase tracking-wide text-white sm:text-4xl">
            BIKEE PRAJAPATI RÉSUMÉ
          </h2>
          <p className="max-w-xl text-sm text-[#CBD2E0]">
            One page technical CV covering AI engineering experience at 28Softwares, agentic workflows, RAG systems, and Shanker Dev Campus academics.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border-2 border-white/25 bg-black/50 px-5 py-2.5 font-mono-hud text-xs font-bold uppercase text-white transition hover:border-[#FFB800] hover:text-[#FFB800]"
          >
            View in Browser
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={profile.resumePath}
            download
            className="inline-flex items-center gap-2 rounded-md border-2 border-[#0A0B0F] bg-[#FF3B30] px-5 py-2.5 font-mono-hud text-xs font-bold uppercase text-white shadow-[4px_4px_0_#000] transition hover:brightness-110"
          >
            Download PDF
            <Download className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
