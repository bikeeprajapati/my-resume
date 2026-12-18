import { z } from 'zod';

export const ProjectTierSchema = z.enum(['flagship', 'featured', 'foundation']);
export type ProjectTier = z.infer<typeof ProjectTierSchema>;

export const ProjectCategorySchema = z.enum([
  'Agentic Workflows',
  'RAG & Search',
  'Climate & Domain AI',
  'MLOps & Backend',
  'Full-Stack Foundations',
]);
export type ProjectCategory = z.infer<typeof ProjectCategorySchema>;

export const CapabilityPillSchema = z.object({
  label: z.string().min(1),
  tone: z.enum(['emerald', 'cyan', 'violet', 'amber']),
});

export const ProfileSchema = z.object({
  name: z.string().min(1),
  handle: z.string().min(1),
  roleTitle: z.string().min(1),
  headline: z.string().min(1),
  bio: z.string().min(1),
  location: z.string().min(1),
  email: z.string().email(),
  availabilityStatus: z.enum(['open', 'selective', 'unavailable']),
  availabilityBadge: z.string().min(1),
  availabilityText: z.string().min(1),
  githubUsername: z.string().min(1),
  huggingFaceUsername: z.string().min(1),
  primaryHfSpaceId: z.string().min(1),
  pipelineNodes: z.array(z.string().min(1)).min(3),
  capabilityPills: z.array(CapabilityPillSchema).min(1),
  resumePath: z.string().min(1),
  socials: z.object({
    github: z.string().url(),
    linkedin: z.string().url(),
    huggingFace: z.string().url(),
  }),
});
export type ProfileData = z.infer<typeof ProfileSchema>;

export const ExperienceItemSchema = z.object({
  id: z.string().min(1),
  company: z.string().min(1),
  role: z.string().min(1),
  type: z.string().min(1),
  period: z.string().min(1),
  location: z.string().min(1),
  summary: z.string().min(1),
  highlights: z.array(z.string().min(1)).min(1),
  stack: z.array(z.string().min(1)).min(1),
  current: z.boolean().default(false),
});
export type ExperienceItem = z.infer<typeof ExperienceItemSchema>;

export const ExperienceListSchema = z.array(ExperienceItemSchema).min(1);

export const EducationItemSchema = z.object({
  id: z.string().min(1),
  institution: z.string().min(1),
  university: z.string().min(1),
  degree: z.string().min(1),
  graduationDate: z.string().min(1),
  location: z.string().min(1),
  summary: z.string().min(1),
  focusAreas: z.array(z.string().min(1)).min(1),
});
export type EducationItem = z.infer<typeof EducationItemSchema>;

export const EducationListSchema = z.array(EducationItemSchema).min(1);

export const ArchitectureStepSchema = z.object({
  stage: z.string().min(1),
  detail: z.string().min(1),
});

export const ProjectOverrideSchema = z.object({
  slug: z.string().min(1),
  repoName: z.string().min(1),
  displayTitle: z.string().min(1),
  tier: ProjectTierSchema,
  category: ProjectCategorySchema,
  featuredOrder: z.number().int().nonnegative(),
  oneLiner: z.string().min(1),
  problemStatement: z.string().min(1),
  architectureSteps: z.array(ArchitectureStepSchema).min(1),
  modelsAndStack: z.array(z.string().min(1)).min(1),
  engineeringTradeoffs: z.array(z.string().min(1)).min(1),
  evaluationNotes: z.string().min(1).optional(),
  demoUrl: z.string().url().optional(),
  dockerUrl: z.string().url().optional(),
  hfSpaceId: z.string().min(1).optional(),
  repoUrl: z.string().url().optional(),
  isPrivate: z.boolean().default(false),
});
export type ProjectOverride = z.infer<typeof ProjectOverrideSchema>;

export const ProjectOverridesConfigSchema = z.object({
  hiddenRepos: z.array(z.string()),
  projects: z.array(ProjectOverrideSchema).min(1),
});
export type ProjectOverridesConfig = z.infer<typeof ProjectOverridesConfigSchema>;

export const FallbackRepoSchema = z.object({
  name: z.string().min(1),
  description: z.string().nullable(),
  url: z.string().url(),
  homepageUrl: z.string().nullable().optional(),
  primaryLanguage: z.string().nullable(),
  topics: z.array(z.string()),
  stars: z.number().int().nonnegative(),
  forks: z.number().int().nonnegative(),
  pushedAt: z.string().min(1),
  defaultBranch: z.string().min(1).default('main'),
  isPinned: z.boolean().default(false),
  isFork: z.boolean().default(false),
  isArchived: z.boolean().default(false),
});
export type FallbackRepo = z.infer<typeof FallbackRepoSchema>;

export const GitHubFallbackSnapshotSchema = z.object({
  capturedAt: z.string().min(1),
  profile: z.object({
    avatarUrl: z.string().url(),
    bio: z.string(),
    location: z.string(),
    publicRepos: z.number().int().nonnegative(),
    followers: z.number().int().nonnegative(),
  }),
  repos: z.array(FallbackRepoSchema).min(1),
});
export type GitHubFallbackSnapshot = z.infer<typeof GitHubFallbackSnapshotSchema>;
