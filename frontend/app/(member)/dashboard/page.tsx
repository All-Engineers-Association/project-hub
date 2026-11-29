import Link from 'next/link';
import { Suspense } from 'react';
import { BentoGrid } from '@/components/ui/bento-grid';
import { CardSpotlight } from '@/components/ui/card-spotlight';
import { MemberDashboardSkeleton } from '@/components/ui/skeleton';
import { apiFetch } from '@/lib/api';
import { MOCK_CURRENT_MEMBER } from '@/lib/mock-data/member';
import { createClient } from '@/lib/supabase/server';

interface AuthenticatedMemberRecord {
    id: string;
    user_id: string | null;
    aea_member_id: string;
    name: string;
    role: 'admin' | 'member';
    github_username: string | null;
    created_at: string;
}

function GitHubIcon() {
    return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
        </svg>
    );
}

async function MemberDashboardContent() {
    const supabase = await createClient();
    const {
        data: { session },
    } = await supabase.auth.getSession();

    const res = await apiFetch('/members/me', {
        accessToken: session?.access_token,
        cache: 'no-store',
    });

    if (res.status === 404) {
        return (
            <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-8 text-center">
                <h1 className="text-xl font-bold text-white">Member profile not linked</h1>
                <p className="mt-2 text-sm text-neutral-400">
                    Your Supabase account is signed in, but no AEA member record is linked to your user ID yet. Contact
                    an administrator to complete onboarding.
                </p>
                <Link href="/" className="mt-4 inline-block text-sm font-medium text-orange-400 hover:text-orange-300">
                    Back to Project Directory
                </Link>
            </div>
        );
    }

    if (!res.ok) {
        return (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-8 text-center">
                <h1 className="text-xl font-bold text-white">Unable to load dashboard</h1>
                <p className="mt-2 text-sm text-red-300">Failed to fetch your profile ({res.status}).</p>
            </div>
        );
    }

    const member = (await res.json()) as AuthenticatedMemberRecord;

    // TODO: Replace aggregatedStats and projectContributions with real backend data once the
    // GET /members/:id/dashboard (member_projects + github_activities aggregation) endpoint exists.
    const aggregatedStats = [
        {
            label: 'Total Commits',
            value: MOCK_CURRENT_MEMBER.totals.totalCommits,
            hint: 'Across all linked AEA projects',
        },
        {
            label: 'Total PRs',
            value: MOCK_CURRENT_MEMBER.totals.totalPRs,
            hint: 'Pull requests authored',
        },
        {
            label: 'Total Issues',
            value: MOCK_CURRENT_MEMBER.totals.totalIssues,
            hint: 'Issues opened & tracked',
        },
    ];
    const projectContributions = MOCK_CURRENT_MEMBER.projects;

    return (
        <div className="space-y-8">
            {/* Profile Header (real backend data from GET /members/me) */}
            <CardSpotlight>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <span className="rounded-md border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 font-mono text-xs text-orange-300">
                                {member.aea_member_id}
                            </span>
                            <span className="text-xs font-medium capitalize text-neutral-400">{member.role}</span>
                        </div>

                        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">{member.name}</h1>
                    </div>

                    {member.github_username ? (
                        <a
                            href={`https://github.com/${member.github_username}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-fit items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 font-mono text-xs text-neutral-200 hover:border-orange-500/50 hover:text-orange-300 transition-colors"
                        >
                            <GitHubIcon />
                            <span>@{member.github_username}</span>
                        </a>
                    ) : (
                        <span className="inline-flex w-fit items-center rounded-lg border border-neutral-800 bg-neutral-950/60 px-3.5 py-2 font-mono text-xs text-neutral-500">
                            GitHub not linked
                        </span>
                    )}
                </div>
            </CardSpotlight>

            {/* Aggregated Stats (Bento Grid) */}
            <section aria-labelledby="aggregated-stats-heading">
                <h2
                    id="aggregated-stats-heading"
                    className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-400"
                >
                    Aggregated Contributions
                </h2>

                <BentoGrid className="md:grid-cols-3 lg:grid-cols-3">
                    {aggregatedStats.map((stat) => (
                        <div
                            key={stat.label}
                            className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/75 p-5 transition-colors hover:border-orange-500/40"
                        >
                            <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                                {stat.label}
                            </span>
                            <span className="mt-3 text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                                {stat.value}
                            </span>
                            <span className="mt-2 text-xs text-neutral-500">{stat.hint}</span>
                        </div>
                    ))}
                </BentoGrid>
            </section>

            {/* Per-Project Breakdown */}
            <section aria-labelledby="project-breakdown-heading">
                <h2
                    id="project-breakdown-heading"
                    className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-400"
                >
                    Per-Project Breakdown
                </h2>

                {projectContributions.length === 0 ? (
                    <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/30 px-6 py-12 text-center text-sm text-neutral-400">
                        No contributions yet — once you&apos;re linked to a project repo, your activity will show up
                        here.
                    </div>
                ) : (
                    <>
                        {/* Desktop Table */}
                        <div className="hidden overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50 md:block">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-neutral-800 bg-neutral-900/90 text-xs uppercase tracking-wider text-neutral-400">
                                    <tr>
                                        <th scope="col" className="px-5 py-3.5 font-medium">
                                            Project
                                        </th>
                                        <th scope="col" className="px-5 py-3.5 font-medium">
                                            Role
                                        </th>
                                        <th scope="col" className="px-5 py-3.5 text-right font-medium">
                                            Commits
                                        </th>
                                        <th scope="col" className="px-5 py-3.5 text-right font-medium">
                                            PRs
                                        </th>
                                        <th scope="col" className="px-5 py-3.5 text-right font-medium">
                                            Issues
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-800/80">
                                    {projectContributions.map((proj) => (
                                        <tr key={proj.projectId} className="transition-colors hover:bg-neutral-900/80">
                                            <td className="px-5 py-4 font-medium">
                                                <Link
                                                    href={`/projects/${proj.projectId}`}
                                                    className="text-neutral-100 hover:text-orange-400 transition-colors"
                                                >
                                                    {proj.projectName}
                                                </Link>
                                            </td>
                                            <td className="px-5 py-4 text-neutral-400">{proj.projectRole}</td>
                                            <td className="px-5 py-4 text-right font-semibold tabular-nums text-neutral-200">
                                                {proj.commits}
                                            </td>
                                            <td className="px-5 py-4 text-right font-semibold tabular-nums text-neutral-200">
                                                {proj.prs}
                                            </td>
                                            <td className="px-5 py-4 text-right font-semibold tabular-nums text-neutral-200">
                                                {proj.issues}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile Stacked Cards */}
                        <div className="space-y-3 md:hidden">
                            {projectContributions.map((proj) => (
                                <div
                                    key={proj.projectId}
                                    className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-4"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <Link
                                            href={`/projects/${proj.projectId}`}
                                            className="text-base font-semibold text-neutral-100 hover:text-orange-400 transition-colors"
                                        >
                                            {proj.projectName}
                                        </Link>
                                        <span className="shrink-0 rounded border border-neutral-700 bg-neutral-800/80 px-2 py-0.5 text-xs text-neutral-300">
                                            {proj.projectRole}
                                        </span>
                                    </div>
                                    <div className="mt-4 grid grid-cols-3 gap-2 border-t border-neutral-800/80 pt-3 text-center">
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                                                Commits
                                            </p>
                                            <p className="mt-0.5 text-sm font-semibold tabular-nums text-neutral-200">
                                                {proj.commits}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wider text-neutral-500">PRs</p>
                                            <p className="mt-0.5 text-sm font-semibold tabular-nums text-neutral-200">
                                                {proj.prs}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                                                Issues
                                            </p>
                                            <p className="mt-0.5 text-sm font-semibold tabular-nums text-neutral-200">
                                                {proj.issues}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </section>
        </div>
    );
}

export default function MemberDashboardPage() {
    return (
        <Suspense fallback={<MemberDashboardSkeleton />}>
            <MemberDashboardContent />
        </Suspense>
    );
}
