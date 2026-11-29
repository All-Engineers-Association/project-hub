'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { EmberSpinner } from '@/components/ui/skeleton';
import type { ProjectCategory, ProjectStatus } from '@/lib/mock-data/projects';
import { cn } from '@/lib/utils';

export interface DirectoryProject {
    id: string;
    name: string;
    description: string | null;
    category: ProjectCategory;
    status: ProjectStatus;
    created_at?: string;
    createdAt?: string;
    techStack?: string[];
}

const CATEGORIES: Array<'All' | ProjectCategory> = ['All', 'Web', 'AI/ML', 'Systems', 'Research'];
const STATUSES: Array<'All' | ProjectStatus> = ['All', 'Active', 'Completed', 'On Hold'];

const STATUS_BADGE_STYLES: Record<ProjectStatus, string> = {
    Active: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    Completed: 'border-neutral-700 bg-neutral-800/80 text-neutral-300',
    'On Hold': 'border-zinc-700/80 bg-zinc-800/60 text-zinc-400',
};

export function ProjectDirectory({
    projects,
    initialSearch = '',
    initialCategory = 'All',
    initialStatus = 'All',
    loadError = false,
}: {
    projects: DirectoryProject[];
    initialSearch?: string;
    initialCategory?: 'All' | ProjectCategory;
    initialStatus?: 'All' | ProjectStatus;
    loadError?: boolean;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const [searchInput, setSearchInput] = useState(initialSearch);
    const [isPending, startTransition] = useTransition();

    function updateUrl(nextSearch: string, nextCategory: 'All' | ProjectCategory, nextStatus: 'All' | ProjectStatus) {
        const params = new URLSearchParams();
        if (nextSearch.trim()) params.set('search', nextSearch.trim());
        if (nextCategory !== 'All') params.set('category', nextCategory);
        if (nextStatus !== 'All') params.set('status', nextStatus);

        const qs = params.toString();
        startTransition(() => {
            router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
        });
    }

    useEffect(() => {
        const trimmed = searchInput.trim();
        if (trimmed === initialSearch.trim()) return;

        const timer = setTimeout(() => {
            updateUrl(trimmed, initialCategory, initialStatus);
        }, 250);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchInput]);

    const hasActiveFilters = initialSearch.trim() !== '' || initialCategory !== 'All' || initialStatus !== 'All';

    function clearFilters() {
        setSearchInput('');
        router.replace(pathname, { scroll: false });
    }

    return (
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
            {/* Search & Filter Bar (URL searchParams driven) */}
            <div className="mb-8 flex flex-col gap-4 rounded-xl border border-neutral-800/90 bg-neutral-900/40 p-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative w-full lg:max-w-sm">
                    <label htmlFor="project-search" className="sr-only">
                        Search projects by name
                    </label>
                    <input
                        id="project-search"
                        type="search"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        placeholder="Search projects by name..."
                        className="w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3.5 py-2 pr-9 text-sm text-neutral-100 placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none focus:ring-1 focus:ring-orange-500/40"
                    />
                    {isPending && (
                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                            <EmberSpinner />
                        </span>
                    )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
                    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by category">
                        {CATEGORIES.map((category) => {
                            const active = initialCategory === category;
                            return (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => updateUrl(searchInput, category, initialStatus)}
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

                    <div className="flex items-center gap-2">
                        <label htmlFor="status-filter" className="text-xs font-medium text-neutral-400">
                            Status
                        </label>
                        <select
                            id="status-filter"
                            value={initialStatus}
                            onChange={(e) =>
                                updateUrl(searchInput, initialCategory, e.target.value as 'All' | ProjectStatus)
                            }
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

            {loadError ? (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 py-12 text-center">
                    <p className="text-sm text-red-300">Unable to load projects from the API right now.</p>
                </div>
            ) : projects.length === 0 ? (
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
                    {projects.map((project) => {
                        const createdDate = (project.created_at ?? project.createdAt ?? '').slice(0, 10);
                        return (
                            <Link
                                key={project.id}
                                href={`/projects/${project.id}`}
                                className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-xl"
                            >
                                <BentoGridItem
                                    title={project.name}
                                    description={project.description ?? 'No description provided.'}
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
                                        project.techStack && project.techStack.length > 0 ? (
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
                                        ) : (
                                            <span className="text-[11px] font-mono text-neutral-500">
                                                Created {createdDate || '—'}
                                            </span>
                                        )
                                    }
                                />
                            </Link>
                        );
                    })}
                </BentoGrid>
            )}
        </section>
    );
}
