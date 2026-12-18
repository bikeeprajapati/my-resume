'use client';

import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import type { ProjectCategory } from '@/lib/content';
import type { PortfolioProject } from '@/lib/github';
import { ProjectCard } from './ProjectCard';

interface ProjectExplorerProps {
  projects: PortfolioProject[];
}

type CategoryFilter = 'All' | ProjectCategory;
type SortMode = 'featured' | 'recent' | 'stars';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Agentic Workflows',
  'RAG & Search',
  'Climate & Domain AI',
  'MLOps & Backend',
  'Full-Stack Foundations',
];

export function ProjectExplorer({ projects }: ProjectExplorerProps) {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortMode>('featured');

  const topTechChips = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const tech of project.modelsAndStack) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([tech]) => tech);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matches = projects.filter((project) => {
      if (category !== 'All' && project.category !== category) return false;
      if (selectedTech && !project.modelsAndStack.includes(selectedTech)) return false;
      if (normalizedQuery) {
        const haystack = [
          project.displayTitle,
          project.repoName,
          project.oneLiner,
          project.category,
          ...project.modelsAndStack,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'stars') {
        return b.stars - a.stars || a.featuredOrder - b.featuredOrder;
      }
      if (sortBy === 'recent') {
        return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
      }
      return a.featuredOrder - b.featuredOrder;
    });
  }, [projects, category, selectedTech, query, sortBy]);

  return (
    <section id="explorer" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-sm bg-[#2D7FF9] px-2.5 py-0.5 font-mono-hud text-[11px] font-bold uppercase tracking-widest text-white">
            CASE ARCHIVE
          </span>
          <h2 className="font-display mt-2 text-4xl uppercase tracking-wide text-white sm:text-5xl">
            ALL <span className="text-[#FFB800]">REPOSITORIES</span>
          </h2>
        </div>

        <div className="flex items-center gap-2 font-mono-hud text-xs text-[#9AA3B5]">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#FFB800]" />
          <label htmlFor="project-sort" className="sr-only">
            Sort projects
          </label>
          <select
            id="project-sort"
            aria-label="Sort projects"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as SortMode)}
            className="rounded-md border-2 border-white/20 bg-[#13161E] px-3 py-2 font-mono-hud text-xs font-bold text-white focus:border-[#FFB800]"
          >
            <option value="featured">Sort: Featured</option>
            <option value="recent">Sort: Recently Updated</option>
            <option value="stars">Sort: Most Starred</option>
          </select>
        </div>
      </div>

      <div className="dispatch-panel mb-6 space-y-4 rounded-xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by AI category">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-md border-2 px-3 py-1.5 font-mono-hud text-xs font-bold transition ${
                    active
                      ? 'border-[#FFB800] bg-[#FFB800] text-[#0A0B0F]'
                      : 'border-white/15 bg-[#0A0B0F] text-[#9AA3B5] hover:border-white/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9AA3B5]" />
            <input
              type="search"
              aria-label="Search projects"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search case files..."
              className="w-full rounded-md border-2 border-white/15 bg-[#0A0B0F] py-2 pl-9 pr-3 font-mono-hud text-xs text-white placeholder:text-[#6B7487] focus:border-[#FFB800] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-3">
          <span className="mr-1 font-mono-hud text-[10px] font-bold uppercase tracking-widest text-[#9AA3B5]">
            Stack:
          </span>
          {topTechChips.map((tech) => {
            const active = selectedTech === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setSelectedTech((prev) => (prev === tech ? null : tech))}
                className={`rounded-sm border px-2.5 py-0.5 font-mono-hud text-[11px] font-bold transition ${
                  active
                    ? 'border-[#FF3B30] bg-[#FF3B30] text-white'
                    : 'border-white/15 bg-[#0A0B0F] text-[#9AA3B5] hover:border-[#FFB800] hover:text-[#FFB800]'
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="dispatch-panel rounded-xl p-10 text-center">
          <p className="font-mono-hud text-sm text-[#9AA3B5]">
            No projects match the active filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setSelectedTech(null);
              setQuery('');
            }}
            className="mt-4 rounded-md bg-[#FFB800] px-4 py-2 font-mono-hud text-xs font-bold uppercase text-[#0A0B0F]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="grid" />
          ))}
        </div>
      )}
    </section>
  );
}
