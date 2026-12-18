import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HeroConsole } from '@/components/HeroConsole';
import { getProfile } from '@/lib/content';

describe('Task 4 HeroConsole component', () => {
  it('renders robotic AI hero banner, pipeline nodes, live telemetry, and availability card', () => {
    const profile = getProfile();
    render(
      <HeroConsole
        profile={profile}
        telemetry={{
          avatarUrl: 'https://avatars.githubusercontent.com/u/bikeeprajapati',
          bio: profile.bio,
          location: profile.location,
          publicRepos: 35,
          followers: 12,
          currentlyBuildingRepo: {
            name: 'dristi-ai-adaptation-engine',
            url: 'https://github.com/bikeeprajapati/dristi-ai-adaptation-engine',
            pushedAt: '2026-12-17T10:00:00Z',
          },
          fromFallback: false,
        }}
        hfStatus="RUNNING"
      />
    );

    expect(screen.getByRole('heading', { name: /Bikee Prajapati/i })).toBeInTheDocument();
    expect(screen.getByText(/BUILDING AI/i)).toBeInTheDocument();
    expect(screen.getByText('Query')).toBeInTheDocument();
    expect(screen.getByText('Hybrid RAG')).toBeInTheDocument();
    expect(screen.getByText('LangGraph')).toBeInTheDocument();
    expect(screen.getByText('FastAPI')).toBeInTheDocument();
    expect(screen.getByText('dristi-ai-adaptation-engine')).toBeInTheDocument();
    expect(screen.getByText(/OPEN TO WORK/i)).toBeInTheDocument();
    expect(screen.getByText('RAG & LangGraph Agents')).toBeInTheDocument();
  });
});
