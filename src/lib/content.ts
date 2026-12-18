import profileRaw from '../../content/profile.json';
import experienceRaw from '../../content/experience.json';
import educationRaw from '../../content/education.json';
import projectsRaw from '../../content/projects.json';
import githubFallbackRaw from '../../content/github-fallback.json';
import {
  EducationListSchema,
  ExperienceListSchema,
  GitHubFallbackSnapshotSchema,
  ProfileSchema,
  ProjectOverridesConfigSchema,
  type EducationItem,
  type ExperienceItem,
  type GitHubFallbackSnapshot,
  type ProfileData,
  type ProjectOverridesConfig,
} from './schemas';

export type {
  EducationItem,
  ExperienceItem,
  FallbackRepo,
  GitHubFallbackSnapshot,
  ProfileData,
  ProjectCategory,
  ProjectOverride,
  ProjectOverridesConfig,
  ProjectTier,
} from './schemas';

export function getProfile(): ProfileData {
  return ProfileSchema.parse(profileRaw);
}

export function getExperience(): ExperienceItem[] {
  return ExperienceListSchema.parse(experienceRaw);
}

export function getEducation(): EducationItem[] {
  return EducationListSchema.parse(educationRaw);
}

export function getProjectOverrides(): ProjectOverridesConfig {
  return ProjectOverridesConfigSchema.parse(projectsRaw);
}

export function getGitHubFallback(): GitHubFallbackSnapshot {
  return GitHubFallbackSnapshotSchema.parse(githubFallbackRaw);
}
