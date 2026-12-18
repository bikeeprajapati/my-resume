import { Briefcase, GraduationCap } from 'lucide-react';
import type { EducationItem, ExperienceItem } from '@/lib/content';

interface ExperienceTimelineProps {
  experience: ExperienceItem[];
  education: EducationItem[];
}

export function ExperienceTimeline({ experience, education }: ExperienceTimelineProps) {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8">
        <span className="inline-block rounded-sm bg-[#FFB800] px-2.5 py-0.5 font-mono-hud text-[11px] font-bold uppercase tracking-widest text-[#0A0B0F]">
          STUDIO HISTORY
        </span>
        <h2 className="font-display mt-2 text-4xl uppercase tracking-wide text-white sm:text-5xl">
          MISSION <span className="text-[#FF3B30]">TIMELINE</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="flex items-center gap-2 font-mono-hud text-xs font-bold uppercase tracking-wider text-[#FFB800]">
            <Briefcase className="h-4 w-4" />
            Field Experience
          </div>

          <div className="relative space-y-5 border-l-2 border-[#FFB800]/50 pl-6">
            {experience.map((item) => (
              <article key={item.id} className="dispatch-panel relative rounded-xl p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[32px] top-6 h-3.5 w-3.5 rounded-sm border-2 border-[#0A0B0F] ${
                    item.current ? 'bg-[#FF3B30]' : 'bg-[#FFB800]'
                  }`}
                />

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-2xl uppercase tracking-wide text-white">
                      {item.role} · <span className="text-[#FFB800]">{item.company}</span>
                    </h3>
                    <p className="font-mono-hud text-xs text-[#9AA3B5]">
                      {item.type} · {item.location}
                    </p>
                  </div>
                  <span className="rounded-sm bg-[#2D7FF9]/20 px-2.5 py-0.5 font-mono-hud text-[11px] font-bold text-[#93C5FD]">
                    {item.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#D0D5E2]">{item.summary}</p>

                <ul className="mt-3 space-y-1.5 text-sm text-[#B4BCCB]">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF3B30]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-white/15 bg-black/40 px-2 py-0.5 font-mono-hud text-[11px] text-[#D0D5E2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex items-center gap-2 font-mono-hud text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
            <GraduationCap className="h-4 w-4 text-[#2D7FF9]" />
            Academy Credentials
          </div>

          {education.map((edu) => (
            <article key={edu.id} className="dispatch-panel rounded-xl p-5 sm:p-6">
              <span className="inline-block rounded-sm bg-[#2D7FF9] px-2.5 py-0.5 font-mono-hud text-[11px] font-bold uppercase text-white">
                Class of {edu.graduationDate}
              </span>
              <h3 className="font-display mt-3 text-2xl uppercase tracking-wide text-white">
                {edu.institution}
              </h3>
              <p className="font-mono-hud text-xs font-bold text-[#FFB800]">{edu.degree}</p>
              <p className="font-mono-hud text-xs text-[#9AA3B5]">
                {edu.university} · {edu.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD2E0]">{edu.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {edu.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-sm border border-[#2D7FF9]/35 bg-[#2D7FF9]/15 px-2 py-0.5 font-mono-hud text-[11px] text-[#93C5FD]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
