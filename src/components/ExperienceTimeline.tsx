import { Briefcase, GraduationCap } from 'lucide-react';
import type { EducationItem, ExperienceItem } from '@/lib/content';

interface ExperienceTimelineProps {
  experience: ExperienceItem[];
  education: EducationItem[];
}

export function ExperienceTimeline({ experience, education }: ExperienceTimelineProps) {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-8 space-y-2">
        <span className="font-mono-hud text-xs uppercase tracking-widest text-emerald-400">
          03 :: Career Telemetry
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Experience and Education
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="flex items-center gap-2 font-mono-hud text-xs uppercase tracking-wider text-cyan-300">
            <Briefcase className="h-4 w-4" />
            Engineering Experience
          </div>

          <div className="relative space-y-5 border-l border-emerald-500/25 pl-6">
            {experience.map((item) => (
              <article key={item.id} className="hud-card relative rounded-xl p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[#060D0B] ${
                    item.current ? 'bg-emerald-400 shadow-[0_0_12px_#10B981]' : 'bg-cyan-400/70'
                  }`}
                />

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {item.role} · <span className="text-emerald-300">{item.company}</span>
                    </h3>
                    <p className="font-mono-hud text-xs text-[#8EA9A2]">
                      {item.type} · {item.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono-hud text-[11px] text-emerald-200">
                    {item.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#B2CBC5]">{item.summary}</p>

                <ul className="mt-3 space-y-1.5 text-sm text-[#95B2AB]">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-emerald-500/15 bg-[#081512] px-2 py-0.5 font-mono-hud text-[11px] text-[#9BB7B0]"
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
          <div className="flex items-center gap-2 font-mono-hud text-xs uppercase tracking-wider text-violet-300">
            <GraduationCap className="h-4 w-4" />
            Education
          </div>

          {education.map((edu) => (
            <article key={edu.id} className="hud-card rounded-xl p-5 sm:p-6">
              <span className="inline-block rounded-full border border-violet-400/30 bg-violet-500/10 px-2.5 py-0.5 font-mono-hud text-[11px] text-violet-200">
                Graduating {edu.graduationDate}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">{edu.institution}</h3>
              <p className="font-mono-hud text-xs text-cyan-300">{edu.degree}</p>
              <p className="font-mono-hud text-xs text-[#8EA9A2]">
                {edu.university} · {edu.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A7C2BC]">{edu.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {edu.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-md border border-violet-400/20 bg-violet-500/10 px-2 py-0.5 font-mono-hud text-[11px] text-violet-200"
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
