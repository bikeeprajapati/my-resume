import { Download, ExternalLink, FileText } from 'lucide-react';
import type { ProfileData } from '@/lib/content';

interface ResumeSectionProps {
  profile: ProfileData;
}

export function ResumeSection({ profile }: ResumeSectionProps) {
  return (
    <section id="resume" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#11141C]/90 p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 font-mono-hud text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C542]">
            <FileText className="h-3.5 w-3.5" />
            04 // Curriculum Vitae
          </span>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Bikee Prajapati Résumé</h2>
          <p className="max-w-xl text-sm text-[#A7B0C2]">
            One page technical CV covering AI engineering experience at 28Softwares, agentic workflows, RAG systems, and Shanker Dev Campus academics.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition hover:border-[#F5C542] hover:text-[#F5C542]"
          >
            View in Browser
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={profile.resumePath}
            download
            className="inline-flex items-center gap-2 rounded-lg bg-[#F5C542] px-4 py-2.5 text-sm font-semibold text-[#0A0B0F] transition hover:brightness-110"
          >
            Download PDF
            <Download className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
