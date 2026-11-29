'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import type { Project, ProjectCategory, ProjectStatus } from '@/lib/mock-data/projects';
import { cn } from '@/lib/utils';

const CATEGORIES: Array<'All' | ProjectCategory> = ['All', 'Web', 'AI/ML', 'Systems', 'Research'];

const STATUSES: Array<'All' | ProjectStatus> = ['All', 'Active', 'Completed', 'On Hold'];

const STATUS_BADGE_STYLES: Record<ProjectStatus, string> = {
    Active: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    Completed: 'border-neutral-700 bg-neutral-800/80 text-neutral-300',
    'On Hold': 'border-zinc-700/80 bg-zinc-800/60 text-zinc-400',
};

export function ProjectDirectory({ projects }: { projects: Project[] }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
    const [selectedStatus, setSelectedStatus] = useState<'All' | ProjectStatus>('All');

    const filteredProjects = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return projects.filter((project) => {
            const matchesName = query === '' || project.name.toLowerCase().includes(query);
            const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
            const matchesStatus = selectedStatus === 'All' || project.status === selectedStatus;
            return matchesName && matchesCategory && matchesStatus;
        });
    }, [projects, searchQuery, selectedCategory, selectedStatus]);

    const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'All' || selectedStatus !== 'All';

    function clearFilters() {
        setSearchQuery('');
        setSelectedCategory('All');
        setSelectedStatus('All');
    }

    return (
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
            {/* Search & Filter Bar (plain Tailwind) */}
            <div className="mb-8 flex flex-col gap-4 rounded-xl border border-neutral-800/90 bg-neutral-900/40 p-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="w-full lg:max-w-sm">
                    <label htmlFor="project-search" className="sr-only">
                        Search projects by name
                    </label>
                    <input
                        id="project-search"
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search projects by name..."
                        className="w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none focus:ring-1 focus:ring-orange-500/40"
                    />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
                    {/* Category Pills */}
                    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by category">
                        {CATEGORIES.map((category) => {
                            const active = selectedCategory === category;
                            return (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => setSelectedCategory(category)}
                                    className={cn(
                                        'rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                                        active
                                            ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40'
                                            : 'bg-neutral-900 text-neutral-400 border border-neutral-800 hover:text-neutral-200 hover:border-neutral-700',
                                    )}
                                >
                                    {category}
                                </button>
                            );
                        })}
                    </div>

                    {/* Status Dropdown */}
                    <div className="flex items-center gap-2">
                        <label htmlFor="status-filter" className="text-xs font-medium text-neutral-400">
                            Status
                        </label>
                        <select
                            id="status-filter"
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value as 'All' | ProjectStatus)}
                            className="rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-1.5 text-xs font-medium text-neutral-200 focus:border-orange-500/60 focus:outline-none focus:ring-1 focus:ring-orange-500/40"
                        >
                            {STATUSES.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Project Grid / Empty State */}
            {filteredProjects.length === 0 ? (
                <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/30 py-16 text-center">
                    <p className="text-sm text-neutral-400">No projects match your filters</p>
                    {hasActiveFilters && (
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-3 text-xs font-medium text-orange-400 hover:text-orange-300 underline underline-offset-4 cursor-pointer"
                        >
                            Reset filters
                        </button>
                    )}
                </div>
            ) : (
                <BentoGrid>
                    {filteredProjects.map((project) => (
                        <Link
                            key={project.id}
                            href={`/projects/${project.id}`}
                            className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-xl"
                        >
                            <BentoGridItem
                                title={project.name}
                                description={project.description}
                                header={
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-xs font-mono uppercase tracking-wider text-orange-400/90">
                                            {project.category}
                                        </span>
                                        <span
                                            className={cn(
                                                'rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
                                                STATUS_BADGE_STYLES[project.status],
                                            )}
                                        >
                                            {project.status}
                                        </span>
                                    </div>
                                }
                                footer={
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.techStack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="rounded bg-neutral-800/90 px-2 py-0.5 text-[11px] font-medium text-neutral-300"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                }
                            />
                        </Link>
                    ))}
                </BentoGrid>
            )}
        </section>
    );
}
