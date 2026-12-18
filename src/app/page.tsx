import { getEducation, getExperience, getProfile } from '@/lib/content';
import { getGitHubProfile, getMergedProjects } from '@/lib/github';
import { getHuggingFaceSpaceStatus } from '@/lib/huggingface';
import { ContactForm } from '@/components/ContactForm';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { HeroConsole } from '@/components/HeroConsole';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectExplorer } from '@/components/ProjectExplorer';
import { ResumeSection } from '@/components/ResumeSection';

export default async function HomePage() {
  const profile = getProfile();
  const experience = getExperience();
  const education = getEducation();

  const [telemetry, projects, hfStatus] = await Promise.all([
    getGitHubProfile(),
    getMergedProjects(),
    getHuggingFaceSpaceStatus(profile.primaryHfSpaceId),
  ]);

  const flagshipProjects = projects.filter((project) => project.tier === 'flagship');

  return (
    <main className="pb-20">
      <HeroConsole profile={profile} telemetry={telemetry} hfStatus={hfStatus} />

      <section id="flagship" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 space-y-2">
          <span className="font-mono-hud text-xs uppercase tracking-widest text-emerald-400">
            01 :: Flagship AI Systems
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Production AI Engines and Agentic Pipelines
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {flagshipProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="flagship" />
          ))}
        </div>
      </section>

      <ProjectExplorer projects={projects} />

      <ExperienceTimeline experience={experience} education={education} />

      <ResumeSection profile={profile} />

      <footer id="contact" className="mx-auto max-w-6xl border-t border-emerald-500/15 px-4 pt-14 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <span className="font-mono-hud text-xs uppercase tracking-widest text-emerald-400">
              05 :: Direct Contact
            </span>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Start a Conversation</h2>
          </div>
          <div className="flex flex-wrap gap-4 font-mono-hud text-xs text-[#9BB7B0]">
            <a href={`mailto:${profile.email}`} className="hover:text-emerald-300">
              {profile.email}
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300"
            >
              GitHub ↗
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-violet-300"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.socials.huggingFace}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300"
            >
              Hugging Face ↗
            </a>
          </div>
        </div>

        <ContactForm directEmail={profile.email} />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-500/10 pt-6 font-mono-hud text-xs text-[#7E9A93]">
          <span>{profile.location}</span>
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </footer>
    </main>
  );
}
