import { describe, expect, it } from 'vitest';
import {
  getEducation,
  getExperience,
  getGitHubFallback,
  getProfile,
  getProjectOverrides,
} from '@/lib/content';

const FORBIDDEN_PROSE_PATTERN = /[—–/]/;

describe('Task 2 typed content layer', () => {
  it('parses profile, experience, education, project overrides, and fallback cleanly', () => {
    const profile = getProfile();
    const experience = getExperience();
    const education = getEducation();
    const overrides = getProjectOverrides();
    const fallback = getGitHubFallback();

    expect(profile.name).toBe('Bikee Prajapati');
    expect(profile.githubUsername).toBe('bikeeprajapati');
    expect(profile.huggingFaceUsername).toBe('Vickypy');
    expect(experience.length).toBeGreaterThan(0);
    expect(education.length).toBeGreaterThan(0);
    expect(overrides.projects.length).toBeGreaterThanOrEqual(6);
    expect(fallback.repos.length).toBeGreaterThan(0);
  });

  it('places 28Softwares first in experience and Shanker Dev Campus in education', () => {
    const experience = getExperience();
    const education = getEducation();

    expect(experience[0].company).toBe('28Softwares');
    expect(experience[0].role).toContain('AI Associate');
    expect(education[0].institution).toContain('Shanker Dev Campus');
    expect(education[0].graduationDate).toContain('December 2026');
  });

  it('classifies flagship AI systems and legacy full-stack foundation projects accurately', () => {
    const { projects } = getProjectOverrides();
    const flagshipSlugs = projects
      .filter((project) => project.tier === 'flagship')
      .map((project) => project.slug);
    const foundationTitles = projects
      .filter((project) => project.tier === 'foundation')
      .map((project) => project.displayTitle);

    expect(flagshipSlugs).toEqual(
      expect.arrayContaining([
        'dristi-ai-adaptation-engine',
        'dristi-ai-score-card-engine',
        'mail-agent',
        'docmind',
      ])
    );
    expect(foundationTitles).toEqual(
      expect.arrayContaining(['Dev Weekends LMS', 'ShopO Multivendor Marketplace'])
    );
  });

  it('enforces zero em-dashes, en-dashes, or slashes in narrative prose', () => {
    const profile = getProfile();
    const experience = getExperience();
    const education = getEducation();
    const { projects } = getProjectOverrides();

    const proseStrings: string[] = [
      profile.headline,
      profile.bio,
      profile.availabilityText,
      ...experience.flatMap((item) => [item.summary, ...item.highlights]),
      ...education.flatMap((item) => [item.summary]),
      ...projects.flatMap((project) => [
        project.oneLiner,
        project.problemStatement,
        ...project.engineeringTradeoffs,
        ...(project.evaluationNotes ? [project.evaluationNotes] : []),
      ]),
    ];

    for (const prose of proseStrings) {
      expect(prose, `Prose violation in: "${prose}"`).not.toMatch(FORBIDDEN_PROSE_PATTERN);
    }
  });
});
