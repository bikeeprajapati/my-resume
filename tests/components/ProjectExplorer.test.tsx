import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ProjectExplorer } from '@/components/ProjectExplorer';
import type { PortfolioProject } from '@/lib/github';

const SAMPLE_PROJECTS: PortfolioProject[] = [
  {
    slug: 'dristi-ai-adaptation-engine',
    repoName: 'dristi-ai-adaptation-engine',
    displayTitle: 'Dristi AI Adaptation Engine',
    tier: 'flagship',
    category: 'Climate & Domain AI',
    featuredOrder: 1,
    oneLiner: 'Climate adaptation engine using LangGraph and hybrid RAG.',
    problemStatement: 'Ground climate recommendations in local hazard data.',
    architectureSteps: [{ stage: 'Retrieval', detail: 'Hybrid RAG over PostGIS.' }],
    modelsAndStack: ['Python', 'LangGraph', 'FastAPI'],
    engineeringTradeoffs: ['Structured outputs over freeform prose.'],
    stars: 2,
    forks: 0,
    primaryLanguage: 'Python',
    topics: ['langgraph'],
    pushedAt: '2026-12-15T10:00:00Z',
    defaultBranch: 'main',
    isLiveSynced: true,
    isPrivate: true,
  },
  {
    slug: 'docmind',
    repoName: 'docmind',
    displayTitle: 'DocMind From Scratch RAG Engine',
    tier: 'flagship',
    category: 'RAG & Search',
    featuredOrder: 2,
    oneLiner: 'PDF retrieval engine built from scratch with FAISS.',
    problemStatement: 'Understand chunking and FAISS without LangChain.',
    architectureSteps: [{ stage: 'Indexing', detail: 'FAISS vector index.' }],
    modelsAndStack: ['Python', 'FAISS', 'FastAPI'],
    engineeringTradeoffs: ['Avoided LangChain abstractions.'],
    stars: 9,
    forks: 1,
    primaryLanguage: 'Python',
    topics: ['faiss'],
    pushedAt: '2026-12-01T10:00:00Z',
    defaultBranch: 'main',
    isLiveSynced: true,
    isPrivate: false,
  },
  {
    slug: 'mail-agent',
    repoName: 'Mail-agent',
    displayTitle: 'Mail Agent Autonomous Workflow',
    tier: 'flagship',
    category: 'Agentic Workflows',
    featuredOrder: 3,
    oneLiner: 'Stateful email triage agent built with LangGraph.',
    problemStatement: 'Stateful triage with approval checkpoints.',
    architectureSteps: [{ stage: 'Graph', detail: 'LangGraph state machine.' }],
    modelsAndStack: ['Python', 'LangGraph', 'PostgreSQL'],
    engineeringTradeoffs: ['Human approval before outbound sends.'],
    stars: 5,
    forks: 0,
    primaryLanguage: 'Python',
    topics: ['langgraph'],
    pushedAt: '2026-12-18T08:00:00Z',
    defaultBranch: 'main',
    isLiveSynced: true,
    isPrivate: false,
  },
];

describe('Task 5 ProjectExplorer component', () => {
  it('filters by category, tech stack, and keyword search, and sorts deterministically', () => {
    render(<ProjectExplorer projects={SAMPLE_PROJECTS} />);

    // Filter by category
    fireEvent.click(screen.getByRole('button', { name: 'RAG & Search' }));
    expect(screen.getByText('DocMind From Scratch RAG Engine')).toBeInTheDocument();
    expect(screen.queryByText('Mail Agent Autonomous Workflow')).not.toBeInTheDocument();

    // Reset category to All, then filter by tech stack LangGraph
    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    fireEvent.click(screen.getByRole('button', { name: 'LangGraph' }));
    expect(screen.getByText('Dristi AI Adaptation Engine')).toBeInTheDocument();
    expect(screen.getByText('Mail Agent Autonomous Workflow')).toBeInTheDocument();
    expect(screen.queryByText('DocMind From Scratch RAG Engine')).not.toBeInTheDocument();

    // Clear tech chip and search by keyword
    fireEvent.click(screen.getByRole('button', { name: 'LangGraph' }));
    const searchInput = screen.getByLabelText(/search projects/i);
    fireEvent.change(searchInput, { target: { value: 'triage' } });
    expect(screen.getByText('Mail Agent Autonomous Workflow')).toBeInTheDocument();
    expect(screen.queryByText('Dristi AI Adaptation Engine')).not.toBeInTheDocument();

    // Clear search and sort by Most Starred -> DocMind (9 stars) should be first
    fireEvent.change(searchInput, { target: { value: '' } });
    const sortSelect = screen.getByLabelText(/sort projects/i);
    fireEvent.change(sortSelect, { target: { value: 'stars' } });
    const headings = screen.getAllByRole('heading', { level: 3 });
    expect(headings[0]).toHaveTextContent('DocMind From Scratch RAG Engine');

    // Sort by Recently Updated -> Mail Agent (Dec 18) should be first
    fireEvent.change(sortSelect, { target: { value: 'recent' } });
    const recentHeadings = screen.getAllByRole('heading', { level: 3 });
    expect(recentHeadings[0]).toHaveTextContent('Mail Agent Autonomous Workflow');
  });
});
