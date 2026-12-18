import {
  getGitHubFallback,
  getProfile,
  getProjectOverrides,
  type FallbackRepo,
  type ProjectCategory,
  type ProjectOverride,
  type ProjectTier,
} from './content';
import { rewriteReadmeRelativeUrls } from './markdown';

export interface LiveProfileTelemetry {
  avatarUrl: string;
  bio: string;
  location: string;
  publicRepos: number;
  followers: number;
  currentlyBuildingRepo: {
    name: string;
    url: string;
    pushedAt: string;
  } | null;
  fromFallback: boolean;
}

export interface PortfolioProject {
  slug: string;
  repoName: string;
  displayTitle: string;
  tier: ProjectTier;
  category: ProjectCategory;
  featuredOrder: number;
  oneLiner: string;
  problemStatement: string;
  architectureSteps: { stage: string; detail: string }[];
  modelsAndStack: string[];
  engineeringTradeoffs: string[];
  evaluationNotes?: string;
  repoUrl?: string;
  demoUrl?: string;
  dockerUrl?: string;
  hfSpaceId?: string;
  stars: number;
  forks: number;
  primaryLanguage: string | null;
  topics: string[];
  pushedAt: string;
  defaultBranch: string;
  isLiveSynced: boolean;
  isPrivate: boolean;
}

export interface PortfolioProjectDetail extends PortfolioProject {
  readmeMarkdown: string | null;
}

interface GitHubRestUser {
  avatar_url?: string;
  bio?: string | null;
  location?: string | null;
  public_repos?: number;
  followers?: number;
}

interface GitHubRestRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage?: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  default_branch?: string;
  fork: boolean;
  archived: boolean;
}

function buildGitHubHeaders(accept = 'application/vnd.github+json'): HeadersInit {
  const headers: Record<string, string> = {
    Accept: accept,
    'User-Agent': 'bikeeprajapati-ai-portfolio',
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function slugifyRepoName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function inferCategoryFromTopics(topics: string[]): ProjectCategory {
  const lower = topics.map((t) => t.toLowerCase());
  if (lower.some((t) => ['langgraph', 'ai-agents', 'agentic', 'agents'].includes(t))) {
    return 'Agentic Workflows';
  }
  if (lower.some((t) => ['rag', 'faiss', 'search', 'vector-db'].includes(t))) {
    return 'RAG & Search';
  }
  if (lower.some((t) => ['climate-ai', 'geospatial', 'postgis'].includes(t))) {
    return 'Climate & Domain AI';
  }
  if (lower.some((t) => ['fastapi', 'docker', 'mlops', 'python'].includes(t))) {
    return 'MLOps & Backend';
  }
  return 'Full-Stack Foundations';
}

function mapRestRepoToNormalized(repo: GitHubRestRepo): FallbackRepo {
  return {
    name: repo.name,
    description: repo.description,
    url: repo.html_url,
    homepageUrl: repo.homepage ?? null,
    primaryLanguage: repo.language,
    topics: repo.topics ?? [],
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    pushedAt: repo.pushed_at,
    defaultBranch: repo.default_branch ?? 'main',
    isPinned: false,
    isFork: repo.fork,
    isArchived: repo.archived,
  };
}

async function fetchLiveRepos(username: string): Promise<{ repos: FallbackRepo[]; fromFallback: boolean }> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`,
      {
        headers: buildGitHubHeaders(),
        next: { revalidate: 3600 },
      } as RequestInit
    );

    if (!response.ok) {
      return { repos: getGitHubFallback().repos, fromFallback: true };
    }

    const raw = (await response.json()) as GitHubRestRepo[];
    if (!Array.isArray(raw)) {
      return { repos: getGitHubFallback().repos, fromFallback: true };
    }

    return {
      repos: raw.map(mapRestRepoToNormalized),
      fromFallback: false,
    };
  } catch {
    return { repos: getGitHubFallback().repos, fromFallback: true };
  }
}

export async function getGitHubProfile(): Promise<LiveProfileTelemetry> {
  const profile = getProfile();
  const fallback = getGitHubFallback();
  const { hiddenRepos } = getProjectOverrides();
  const hiddenSet = new Set(hiddenRepos.map((r) => r.toLowerCase()));

  const { repos, fromFallback: reposFromFallback } = await fetchLiveRepos(profile.githubUsername);
  const latestActiveRepo = repos
    .filter((r) => !r.isFork && !r.isArchived && !hiddenSet.has(r.name.toLowerCase()))
    .sort((a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime())[0];

  const currentlyBuildingRepo = latestActiveRepo
    ? {
        name: latestActiveRepo.name,
        url: latestActiveRepo.url,
        pushedAt: latestActiveRepo.pushedAt,
      }
    : null;

  try {
    const response = await fetch(`https://api.github.com/users/${profile.githubUsername}`, {
      headers: buildGitHubHeaders(),
      next: { revalidate: 3600 },
    } as RequestInit);

    if (!response.ok) {
      return {
        ...fallback.profile,
        currentlyBuildingRepo,
        fromFallback: true,
      };
    }

    const user = (await response.json()) as GitHubRestUser;
    return {
      avatarUrl: user.avatar_url || fallback.profile.avatarUrl,
      bio: user.bio || fallback.profile.bio,
      location: user.location || fallback.profile.location,
      publicRepos: typeof user.public_repos === 'number' ? user.public_repos : fallback.profile.publicRepos,
      followers: typeof user.followers === 'number' ? user.followers : fallback.profile.followers,
      currentlyBuildingRepo,
      fromFallback: reposFromFallback,
    };
  } catch {
    return {
      ...fallback.profile,
      currentlyBuildingRepo,
      fromFallback: true,
    };
  }
}

function buildProjectFromOverride(
  override: ProjectOverride,
  repo: FallbackRepo | undefined,
  fromFallback: boolean
): PortfolioProject {
  const mergedStack = Array.from(
    new Set([
      ...override.modelsAndStack,
      ...(repo?.primaryLanguage ? [repo.primaryLanguage] : []),
    ])
  );

  return {
    slug: override.slug,
    repoName: override.repoName,
    displayTitle: override.displayTitle,
    tier: override.tier,
    category: override.category,
    featuredOrder: override.featuredOrder,
    oneLiner: override.oneLiner,
    problemStatement: override.problemStatement,
    architectureSteps: override.architectureSteps,
    modelsAndStack: mergedStack,
    engineeringTradeoffs: override.engineeringTradeoffs,
    evaluationNotes: override.evaluationNotes,
    repoUrl: override.isPrivate ? undefined : (repo?.url ?? override.repoUrl),
    demoUrl: override.demoUrl ?? repo?.homepageUrl ?? undefined,
    dockerUrl: override.dockerUrl,
    hfSpaceId: override.hfSpaceId,
    stars: override.isPrivate ? 0 : (repo?.stars ?? 0),
    forks: override.isPrivate ? 0 : (repo?.forks ?? 0),
    primaryLanguage: repo?.primaryLanguage ?? override.modelsAndStack[0] ?? null,
    topics: repo?.topics ?? [],
    pushedAt: repo?.pushedAt ?? getGitHubFallback().capturedAt,
    defaultBranch: repo?.defaultBranch ?? 'main',
    isLiveSynced: Boolean(!override.isPrivate && repo && !fromFallback),
    isPrivate: Boolean(override.isPrivate),
  };
}

function buildProjectFromDiscoveredRepo(
  repo: FallbackRepo,
  order: number,
  fromFallback: boolean
): PortfolioProject {
  const cleanTopics = repo.topics.filter((t) => t.toLowerCase() !== 'portfolio');
  const stack = Array.from(
    new Set([
      ...(repo.primaryLanguage ? [repo.primaryLanguage] : []),
      ...cleanTopics.slice(0, 5),
    ])
  );

  return {
    slug: slugifyRepoName(repo.name),
    repoName: repo.name,
    displayTitle: repo.name
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase()),
    tier: 'featured',
    category: inferCategoryFromTopics(cleanTopics),
    featuredOrder: order,
    oneLiner: repo.description || 'Public engineering repository synced automatically from GitHub.',
    problemStatement:
      repo.description || 'Automatically synced project repository tagged for portfolio inclusion.',
    architectureSteps: [
      {
        stage: 'Repository Source',
        detail: 'Synced live from GitHub with automated README inspection and topic metadata.',
      },
    ],
    modelsAndStack: stack.length > 0 ? stack : ['Python'],
    engineeringTradeoffs: [
      'Maintained as an open public repository with live updates reflected automatically.',
    ],
    repoUrl: repo.url,
    demoUrl: repo.homepageUrl ?? undefined,
    stars: repo.stars,
    forks: repo.forks,
    primaryLanguage: repo.primaryLanguage,
    topics: cleanTopics,
    pushedAt: repo.pushedAt,
    defaultBranch: repo.defaultBranch,
    isLiveSynced: !fromFallback,
    isPrivate: false,
  };
}

export async function getMergedProjects(): Promise<PortfolioProject[]> {
  const profile = getProfile();
  const { hiddenRepos, projects: overrides } = getProjectOverrides();
  const hiddenSet = new Set(hiddenRepos.map((r) => r.toLowerCase()));
  const { repos, fromFallback } = await fetchLiveRepos(profile.githubUsername);

  const repoMap = new Map<string, FallbackRepo>();
  for (const repo of repos) {
    repoMap.set(repo.name.toLowerCase(), repo);
  }

  const merged: PortfolioProject[] = [];
  const handledRepoNames = new Set<string>();

  for (const override of overrides) {
    const key = override.repoName.toLowerCase();
    if (hiddenSet.has(key)) continue;
    handledRepoNames.add(key);
    merged.push(buildProjectFromOverride(override, repoMap.get(key), fromFallback));
  }

  let discoveredOrder = 50;
  for (const repo of repos) {
    const key = repo.name.toLowerCase();
    if (handledRepoNames.has(key) || hiddenSet.has(key)) continue;
    if (repo.isFork || repo.isArchived) continue;

    const hasPortfolioTopic = repo.topics.some((t) => t.toLowerCase() === 'portfolio');
    if (!repo.isPinned && !hasPortfolioTopic) continue;

    merged.push(buildProjectFromDiscoveredRepo(repo, discoveredOrder++, fromFallback));
  }

  return merged.sort((a, b) => a.featuredOrder - b.featuredOrder);
}

export async function getProjectBySlug(slug: string): Promise<PortfolioProjectDetail | null> {
  const projects = await getMergedProjects();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return null;

  const profile = getProfile();
  let readmeMarkdown: string | null = null;

  if (project.isPrivate) {
    return {
      ...project,
      readmeMarkdown: null,
    };
  }

  try {
    const response = await fetch(
      `https://api.github.com/repos/${profile.githubUsername}/${project.repoName}/readme`,
      {
        headers: buildGitHubHeaders('application/vnd.github.raw+json'),
        next: { revalidate: 21600 },
      } as RequestInit
    );

    if (response.ok) {
      const rawMarkdown = await response.text();
      readmeMarkdown = rewriteReadmeRelativeUrls(
        rawMarkdown,
        profile.githubUsername,
        project.repoName,
        project.defaultBranch
      );
    }
  } catch {
    readmeMarkdown = null;
  }

  return {
    ...project,
    readmeMarkdown,
  };
}
