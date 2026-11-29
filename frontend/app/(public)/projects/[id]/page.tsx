import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ProjectDashboardTabs, type ProjectDashboardData } from '@/components/projects/project-dashboard-tabs';
import { apiFetch } from '@/lib/api';
import type { ProjectStatus } from '@/lib/mock-data/projects';
import { cn } from '@/lib/utils';

const STATUS_BADGE_STYLES: Record<ProjectStatus, string> = {
    Active: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    Completed: 'border-neutral-700 bg-neutral-800/80 text-neutral-300',
    'On Hold': 'border-zinc-700/80 bg-zinc-800/60 text-zinc-400',
};

function GitHubIcon() {
    return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
        </svg>
    );
}

async function ProjectDashboardContent({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    let res: Response;
    try {
        res = await apiFetch(`/projects/${id}/dashboard`, { cache: 'no-store' });
    } catch {
        return (
            <section className="mx-auto max-w-xl px-4 py-16 text-center">
                <h1 className="text-2xl font-bold text-white">Unable to load project</h1>
                <p className="mt-2 text-sm text-neutral-400">Could not reach the backend API.</p>
                <Link href="/" className="mt-4 inline-block text-sm text-orange-400 hover:text-orange-300">
                    Back to Project Directory
                </Link>
            </section>
        );
    }

    if (res.status === 404 || res.status === 400) {
        notFound();
    }

    if (!res.ok) {
        return (
            <section className="mx-auto max-w-xl px-4 py-16 text-center">
                <h1 className="text-2xl font-bold text-white">Unable to load project</h1>
                <p className="mt-2 text-sm text-neutral-400">An unexpected error occurred ({res.status}).</p>
                <Link href="/" className="mt-4 inline-block text-sm text-orange-400 hover:text-orange-300">
                    Back to Project Directory
                </Link>
            </section>
        );
    }

    const project = (await res.json()) as ProjectDashboardData;
    const hasRepo = Boolean(project.repoOwner && project.repoName);
    const repoFullName = hasRepo ? `${project.repoOwner}/${project.repoName}` : null;
    const repoUrl = repoFullName ? `https://github.com/${repoFullName}` : null;

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-orange-400 transition-colors"
            >
                <span aria-hidden="true">&larr;</span>
                <span>Back to Project Directory</span>
            </Link>

            {/* Project Header */}
            <header className="mt-6 rounded-2xl border border-neutral-800/90 bg-neutral-900/50 p-6 sm:p-8">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 text-xs font-mono uppercase tracking-wider text-orange-300">
                                {project.category}
                            </span>
                            <span
                                className={cn(
                                    'rounded-full border px-2.5 py-0.5 text-xs font-medium',
                                    STATUS_BADGE_STYLES[project.status],
                                )}
                            >
                                {project.status}
                            </span>
                            <span className="text-xs text-neutral-500">Created {project.createdAt.slice(0, 10)}</span>
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{project.name}</h1>

                        <p className="max-w-3xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                            {project.description ?? 'No description provided.'}
                        </p>
                    </div>

                    {repoUrl && repoFullName ? (
                        <a
                            href={repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 font-mono text-xs text-neutral-200 hover:border-orange-500/50 hover:text-orange-300 transition-colors"
                        >
                            <GitHubIcon />
                            <span>{repoFullName}</span>
                        </a>
                    ) : (
                        <span className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-950/60 px-3.5 py-2 font-mono text-xs text-neutral-500">
                            No repository linked
                        </span>
                    )}
                </div>
            </header>

            {/* Interactive Tabs */}
            <div className="mt-8">
                <ProjectDashboardTabs project={project} />
            </div>
        </div>
    );
}

export default function ProjectDashboardPage({ params }: PageProps<'/projects/[id]'>) {
    return (
        <Suspense
            fallback={
                <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-neutral-400 sm:px-6 lg:px-8">
                    Loading project dashboard…
                </div>
            }
        >
            <ProjectDashboardContent params={params} />
        </Suspense>
    );
}
