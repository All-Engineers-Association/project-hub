import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { BentoGrid } from '@/components/ui/bento-grid';
import { CardSpotlight } from '@/components/ui/card-spotlight';
import { getPublicMemberProfile } from '@/lib/mock-data/member';

function GitHubIcon() {
    return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
        </svg>
    );
}

async function PublicMemberProfileContent({ params }: { params: Promise<{ username: string }> }) {
    const { username } = await params;
    const profile = getPublicMemberProfile(username);

    if (!profile) {
        notFound();
    }

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
            <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-orange-400 transition-colors"
            >
                <span aria-hidden="true">&larr;</span>
                <span>Back to Project Directory</span>
            </Link>

            {/* Public Profile Card */}
            <CardSpotlight>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <span className="rounded-md border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 text-xs font-medium text-orange-300">
                            AEA Member
                        </span>
                        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">{profile.name}</h1>
                        <p className="mt-1 text-sm text-neutral-400">{profile.role}</p>
                    </div>

                    <a
                        href={`https://github.com/${profile.githubUsername}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 font-mono text-xs text-neutral-200 hover:border-orange-500/50 hover:text-orange-300 transition-colors"
                    >
                        <GitHubIcon />
                        <span>@{profile.githubUsername}</span>
                    </a>
                </div>
            </CardSpotlight>

            {/* Public Stats */}
            <BentoGrid className="md:grid-cols-2 lg:grid-cols-2">
                <div className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/75 p-5">
                    <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                        Total Public Commits
                    </span>
                    <span className="mt-3 text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                        {profile.totalCommits}
                    </span>
                    <span className="mt-2 text-xs text-neutral-500">
                        Across {profile.projects.length} AEA project
                        {profile.projects.length === 1 ? '' : 's'}
                    </span>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/75 p-5">
                    <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                        Projects Contributed To
                    </span>
                    <span className="mt-3 text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                        {profile.projects.length}
                    </span>
                    <span className="mt-2 text-xs text-neutral-500">Active &amp; archived repositories</span>
                </div>
            </BentoGrid>

            {/* Contributed Projects List */}
            <section aria-labelledby="member-projects-heading">
                <h2
                    id="member-projects-heading"
                    className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-400"
                >
                    Project Contributions
                </h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {profile.projects.map((proj) => (
                        <Link
                            key={proj.projectId}
                            href={`/projects/${proj.projectId}`}
                            className="flex items-center justify-between gap-4 rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 transition-colors hover:border-orange-500/40"
                        >
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-neutral-100">{proj.projectName}</p>
                                <p className="mt-0.5 text-xs text-neutral-400">
                                    {proj.category} · {proj.status}
                                </p>
                            </div>
                            <span className="shrink-0 rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-orange-300">
                                {proj.commitCount} commits
                            </span>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default function PublicMemberProfilePage({ params }: PageProps<'/members/[username]'>) {
    return (
        <Suspense
            fallback={
                <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-neutral-400 sm:px-6 lg:px-8">
                    Loading member profile…
                </div>
            }
        >
            <PublicMemberProfileContent params={params} />
        </Suspense>
    );
}
