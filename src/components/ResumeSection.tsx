import { Download, ExternalLink, FileText } from 'lucide-react';
import type { ProfileData } from '@/lib/content';

interface ResumeSectionProps {
  profile: ProfileData;
}

export function ResumeSection({ profile }: ResumeSectionProps) {
  return (
    <section id="resume" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="hud-card flex flex-col items-start justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 font-mono-hud text-xs uppercase tracking-widest text-emerald-400">
            <FileText className="h-3.5 w-3.5" />
            04 :: Curriculum Vitae
          </span>
          <h2 className="text-2xl font-bold text-white">Bikee Prajapati Résumé</h2>
          <p className="max-w-xl text-sm text-[#A7C2BC]">
            One page technical CV covering AI engineering experience at 28Softwares, agentic workflows, RAG systems, and Shanker Dev Campus academics.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-500/20"
          >
            View in Browser
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={profile.resumePath}
            download
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-2.5 text-sm font-semibold text-[#04120E] transition hover:brightness-110"
          >
            Download PDF
            <Download className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
