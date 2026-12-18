import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  getGitHubProfile,
  getMergedProjects,
  getProjectBySlug,
} from '@/lib/github';

describe('Task 3 GitHub ISR service & fallback', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('falls back gracefully to github-fallback.json on 403 rate limit', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('API rate limit exceeded', { status: 403 })
    );

    const profile = await getGitHubProfile();
    const projects = await getMergedProjects();

    expect(profile.fromFallback).toBe(true);
    expect(profile.publicRepos).toBeGreaterThan(0);
    expect(profile.currentlyBuildingRepo).toBeTruthy();
    expect(projects.length).toBeGreaterThanOrEqual(4);
    expect(projects[0].tier).toBe('flagship');
  });

  it('filters out forks, archived repos, untagged noise repos, and hiddenRepos', async () => {
    const restRepos = [
      {
        name: 'dristi-ai-adaptation-engine',
        description: 'Climate AI engine',
        html_url: 'https://github.com/bikeeprajapati/dristi-ai-adaptation-engine',
        homepage: null,
        language: 'Python',
        topics: ['portfolio', 'langgraph'],
        stargazers_count: 5,
        forks_count: 1,
        pushed_at: '2026-12-16T10:00:00Z',
        default_branch: 'main',
        fork: false,
        archived: false,
      },
      {
        name: 'new-portfolio-agent',
        description: 'Tagged portfolio repo',
        html_url: 'https://github.com/bikeeprajapati/new-portfolio-agent',
        homepage: null,
        language: 'Python',
        topics: ['portfolio', 'fastapi'],
        stargazers_count: 3,
        forks_count: 0,
        pushed_at: '2026-12-17T12:00:00Z',
        default_branch: 'main',
        fork: false,
        archived: false,
      },
      {
        name: 'some-forked-lib',
        description: 'Should be excluded because fork',
        html_url: 'https://github.com/bikeeprajapati/some-forked-lib',
        homepage: null,
        language: 'Python',
        topics: ['portfolio'],
        stargazers_count: 100,
        forks_count: 20,
        pushed_at: '2026-12-17T12:00:00Z',
        default_branch: 'main',
        fork: true,
        archived: false,
      },
      {
        name: 'old-archived-demo',
        description: 'Should be excluded because archived',
        html_url: 'https://github.com/bikeeprajapati/old-archived-demo',
        homepage: null,
        language: 'JavaScript',
        topics: ['portfolio'],
        stargazers_count: 2,
        forks_count: 0,
        pushed_at: '2025-01-01T00:00:00Z',
        default_branch: 'main',
        fork: false,
        archived: true,
      },
      {
        name: 'random-untagged-scratch',
        description: 'Should be excluded because not tagged portfolio or overridden',
        html_url: 'https://github.com/bikeeprajapati/random-untagged-scratch',
        homepage: null,
        language: 'Python',
        topics: ['experiment'],
        stargazers_count: 0,
        forks_count: 0,
        pushed_at: '2026-12-17T00:00:00Z',
        default_branch: 'main',
        fork: false,
        archived: false,
      },
      {
        name: 'my-resume',
        description: 'Should be excluded because in hiddenRepos',
        html_url: 'https://github.com/bikeeprajapati/my-resume',
        homepage: null,
        language: 'TypeScript',
        topics: ['portfolio'],
        stargazers_count: 1,
        forks_count: 0,
        pushed_at: '2026-12-18T00:00:00Z',
        default_branch: 'master',
        fork: false,
        archived: false,
      },
    ];

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(restRepos), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    const projects = await getMergedProjects();
    const repoNames = projects.map((p) => p.repoName);

    expect(repoNames).toContain('dristi-ai-adaptation-engine');
    expect(repoNames).toContain('new-portfolio-agent');
    expect(repoNames).not.toContain('some-forked-lib');
    expect(repoNames).not.toContain('old-archived-demo');
    expect(repoNames).not.toContain('random-untagged-scratch');
    expect(repoNames).not.toContain('my-resume');
  });

  it('fetches and rewrites README markdown in getProjectBySlug', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('/readme')) {
        return new Response('# Mail Agent\n\n![flow](./docs/flow.png)', {
          status: 200,
          headers: { 'Content-Type': 'text/plain' },
        });
      }
      return new Response('rate limited', { status: 403 });
    });

    const detail = await getProjectBySlug('mail-agent');
    expect(detail).not.toBeNull();
    expect(detail?.readmeMarkdown).toContain(
      'https://raw.githubusercontent.com/bikeeprajapati/Mail-agent/main/docs/flow.png'
    );

    const missing = await getProjectBySlug('does-not-exist-slug');
    expect(missing).toBeNull();
  });

  it('never exposes GitHub repo URLs for private repos', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('rate limited', { status: 403 })
    );

    const projects = await getMergedProjects();
    const adaptation = projects.find((p) => p.slug === 'dristi-ai-adaptation-engine');
    const scorecard = projects.find((p) => p.slug === 'dristi-ai-score-card-engine');

    expect(adaptation?.isPrivate).toBe(true);
    expect(adaptation?.repoUrl).toBeUndefined();
    expect(scorecard?.isPrivate).toBe(true);
    expect(scorecard?.repoUrl).toBeUndefined();
  });
});
