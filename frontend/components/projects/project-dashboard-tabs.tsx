'use client';

import Link from 'next/link';
import { HoverEffect, type HoverStatItem } from '@/components/ui/card-hover-effect';
import { Tabs, type TabItem } from '@/components/ui/tabs';
import { Timeline, type TimelineEntry } from '@/components/ui/timeline';
import type { ProjectCategory, ProjectStatus } from '@/lib/mock-data/projects';
import type { ActivityType } from '@/lib/mock-data/projects-detail';
import { formatRelativeTime } from '@/lib/utils';

export interface ProjectDashboardData {
    id: string;
    name: string;
    description: string | null;
    category: ProjectCategory;
    status: ProjectStatus;
    createdAt: string;
    repoOwner: string | null;
    repoName: string | null;
    techStack?: string[];
    metrics: {
        totalCommits: number;
        totalPRs: number;
        totalIssues: number;
        contributorCount: number;
    };
    recentActivity: Array<{
        type: ActivityType;
        authorGithub: string;
        message: string | null;
        occurredAt: string;
    }>;
    contributors: Array<{
        name: string;
        githubUsername: string | null;
        commitCount: number;
    }>;
}

function CommitIcon() {
    return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M11.93 8.5a4.002 4.002 0 0 1-7.86 0H.75a.75.75 0 0 1 0-1.5h3.32a4.002 4.002 0 0 1 7.86 0h3.32a.75.75 0 0 1 0 1.5Zm-1.43-.75a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z" />
        </svg>
    );
}

function PullRequestIcon() {
    return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z" />
        </svg>
    );
}

function IssueIcon() {
    return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
            <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z" />
        </svg>
    );
}

const ACTIVITY_META: Record<
    ActivityType,
    { label: string; iconClass: string; badgeClass: string; Icon: () => React.ReactNode }
> = {
    commit: {
        label: 'Commit',
        iconClass: 'border-orange-500/50 text-orange-400',
        badgeClass: 'bg-orange-500/10 text-orange-300 border-orange-500/30',
        Icon: CommitIcon,
    },
    pr: {
        label: 'Pull Request',
        iconClass: 'border-emerald-500/50 text-emerald-400',
        badgeClass: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
        Icon: PullRequestIcon,
    },
    issue: {
        label: 'Issue',
        iconClass: 'border-amber-500/50 text-amber-300',
        badgeClass: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
        Icon: IssueIcon,
    },
};

export function ProjectDashboardTabs({ project }: { project: ProjectDashboardData }) {
    const statItems: HoverStatItem[] = [
        {
            label: 'Total Commits',
            value: project.metrics.totalCommits,
            hint: 'Synced from default branch',
        },
        {
            label: 'Total PRs',
            value: project.metrics.totalPRs,
            hint: 'Merged & open pull requests',
        },
        {
            label: 'Total Issues',
            value: project.metrics.totalIssues,
            hint: 'Tracked repository issues',
        },
        {
            label: 'Contributors',
            value: project.metrics.contributorCount,
            hint: 'Active AEA engineers',
        },
    ];

    const timelineEntries: TimelineEntry[] = project.recentActivity.map((entry, idx) => {
        const meta = ACTIVITY_META[entry.type];
        const Icon = meta.Icon;

        return {
            id: `${entry.type}-${entry.occurredAt}-${idx}`,
            icon: <Icon />,
            iconClassName: meta.iconClass,
            title: entry.message ?? 'Repository activity',
            subtitle: (
                <div className="flex flex-wrap items-center gap-2">
                    <span
                        className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${meta.badgeClass}`}
                    >
                        {meta.label}
                    </span>
                    <span>
                        by{' '}
                        <a
                            href={`https://github.com/${entry.authorGithub}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-neutral-300 hover:text-orange-400 transition-colors"
                        >
                            @{entry.authorGithub}
                        </a>
                    </span>
                </div>
            ),
            timestamp: formatRelativeTime(entry.occurredAt),
        };
    });

    const sortedContributors = [...project.contributors].sort((a, b) => b.commitCount - a.commitCount);
    const techStack = project.techStack ?? [];

    const tabs: TabItem[] = [
        {
            title: 'Overview',
            value: 'overview',
            content: (
                <div className="space-y-8">
                    <div>
                        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-400">
                            Repository Metrics
                        </h2>
                        <HoverEffect items={statItems} />
                    </div>

                    <div className="rounded-xl border border-neutral-800/90 bg-neutral-900/40 p-6">
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                            Project Summary
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                            {project.description ?? 'No description provided.'}
                        </p>
                        {techStack.length > 0 && (
                            <div className="mt-5 flex flex-wrap gap-2">
                                {techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-md border border-neutral-800 bg-neutral-950 px-2.5 py-1 text-xs font-medium text-neutral-300"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            ),
        },
        {
            title: 'Activity',
            value: 'activity',
            content: (
                <div>
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                            Recent GitHub Activity
                        </h2>
                        <span className="text-xs text-neutral-500">Showing {timelineEntries.length} latest events</span>
                    </div>
                    {timelineEntries.length === 0 ? (
                        <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 py-12 text-center text-sm text-neutral-400">
                            No cached GitHub activity yet.
                        </div>
                    ) : (
                        <Timeline entries={timelineEntries} />
                    )}
                </div>
            ),
        },
        {
            title: 'Contributors',
            value: 'contributors',
            content: (
                <div>
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                            Project Contributors
                        </h2>
                        <span className="text-xs text-neutral-500">Sorted by commits</span>
                    </div>
                    {sortedContributors.length === 0 ? (
                        <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 py-12 text-center text-sm text-neutral-400">
                            No contributors linked to this project yet.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {sortedContributors.map((contributor, idx) => (
                                <div
                                    key={`${contributor.name}-${idx}`}
                                    className="flex items-center justify-between gap-4 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4 transition-colors hover:border-neutral-700"
                                >
                                    <div className="min-w-0">
                                        {contributor.githubUsername ? (
                                            <Link
                                                href={`/members/${contributor.githubUsername}`}
                                                className="block truncate text-sm font-semibold text-neutral-100 hover:text-orange-400 transition-colors"
                                            >
                                                {contributor.name}
                                            </Link>
                                        ) : (
                                            <p className="truncate text-sm font-semibold text-neutral-100">
                                                {contributor.name}
                                            </p>
                                        )}
                                        {contributor.githubUsername && (
                                            <a
                                                href={`https://github.com/${contributor.githubUsername}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="mt-0.5 inline-block truncate font-mono text-xs text-neutral-400 hover:text-orange-400 transition-colors"
                                            >
                                                @{contributor.githubUsername}
                                            </a>
                                        )}
                                    </div>
                                    <span className="shrink-0 rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-orange-300">
                                        {contributor.commitCount} commits
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ),
        },
    ];

    return <Tabs tabs={tabs} />;
}
