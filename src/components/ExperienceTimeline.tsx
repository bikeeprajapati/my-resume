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
        <span className="font-mono-hud text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C542]">
          03 // Background
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Experience and Education
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="flex items-center gap-2 font-mono-hud text-xs font-semibold uppercase tracking-wider text-[#F5C542]">
            <Briefcase className="h-4 w-4" />
            Work Experience
          </div>

          <div className="relative space-y-5 border-l border-white/15 pl-6">
            {experience.map((item) => (
              <article
                key={item.id}
                className="relative rounded-xl border border-white/10 bg-[#11141C]/90 p-5 sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[30px] top-6 h-3 w-3 rounded-full border-2 border-[#0A0B0F] ${
                    item.current ? 'bg-[#F5C542]' : 'bg-white/40'
                  }`}
                />

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {item.role} · <span className="text-[#F5C542]">{item.company}</span>
                    </h3>
                    <p className="font-mono-hud text-xs text-[#9AA3B5]">
                      {item.type} · {item.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 font-mono-hud text-[11px] text-[#CBD2E0]">
                    {item.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#CBD2E0]">{item.summary}</p>

                <ul className="mt-3 space-y-1.5 text-sm text-[#A7B0C2]">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C542]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-black/35 px-2 py-0.5 font-mono-hud text-[11px] text-[#CBD2E0]"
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
          <div className="flex items-center gap-2 font-mono-hud text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
            <GraduationCap className="h-4 w-4 text-[#2D7FF9]" />
            Education
          </div>

          {education.map((edu) => (
            <article
              key={edu.id}
              className="rounded-xl border border-white/10 bg-[#11141C]/90 p-5 sm:p-6"
            >
              <span className="inline-block rounded-full border border-[#2D7FF9]/40 bg-[#2D7FF9]/15 px-3 py-0.5 font-mono-hud text-[11px] text-[#93C5FD]">
                Graduating {edu.graduationDate}
              </span>
              <h3 className="mt-3 text-xl font-bold text-white">{edu.institution}</h3>
              <p className="font-mono-hud text-xs font-medium text-[#F5C542]">{edu.degree}</p>
              <p className="font-mono-hud text-xs text-[#9AA3B5]">
                {edu.university} · {edu.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A7B0C2]">{edu.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {edu.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-md border border-white/10 bg-black/35 px-2 py-0.5 font-mono-hud text-[11px] text-[#CBD2E0]"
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
