import { getEducation, getExperience, getProfile } from '@/lib/content';
import { getGitHubProfile, getMergedProjects } from '@/lib/github';
import { getHuggingFaceSpaceStatus } from '@/lib/huggingface';
import { AgentRosterSlider } from '@/components/AgentRosterSlider';
import { ContactForm } from '@/components/ContactForm';
import { DraggableStatsDeck } from '@/components/DraggableStatsDeck';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { HeroConsole } from '@/components/HeroConsole';
import { KineticTypeSlider } from '@/components/KineticTypeSlider';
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

      {/* AdHoc-inspired Interactive Typography Slider */}
      <KineticTypeSlider />

      {/* AdHoc-inspired Interactive Character / Agent Roster Slider */}
      <AgentRosterSlider projects={flagshipProjects} />

      {/* AdHoc-inspired Draggable Stats Cards Desk */}
      <DraggableStatsDeck
        publicRepos={telemetry.publicRepos}
        flagshipCount={flagshipProjects.length}
      />

      <ProjectExplorer projects={projects} />

      <ExperienceTimeline experience={experience} education={education} />

      <ResumeSection profile={profile} />

      <footer id="contact" className="mx-auto max-w-6xl border-t-2 border-white/15 px-4 pt-14 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-sm bg-[#FF3B30] px-2.5 py-0.5 font-mono-hud text-[11px] font-bold uppercase tracking-widest text-white">
              OPEN CHANNEL
            </span>
            <h2 className="font-display mt-2 text-4xl uppercase tracking-wide text-white sm:text-5xl">
              SEND A <span className="text-[#FFB800]">DISPATCH</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-4 font-mono-hud text-xs font-bold text-[#CBD2E0]">
            <a href={`mailto:${profile.email}`} className="hover:text-[#FFB800]">
              {profile.email}
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GitHub ↗
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#93C5FD]"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.socials.huggingFace}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFB800]"
            >
              Hugging Face ↗
            </a>
          </div>
        </div>

        <ContactForm directEmail={profile.email} />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-6 font-mono-hud text-xs text-[#9AA3B5]">
          <span>{profile.location}</span>
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </footer>
    </main>
  );
}
