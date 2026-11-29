import { MOCK_PROJECTS } from '@/lib/mock-data/projects';
import { getProjectDetailById } from '@/lib/mock-data/projects-detail';

export default function AdminAnalyticsPage() {
    const projectBreakdowns = MOCK_PROJECTS.map((project) => {
        const detail = getProjectDetailById(project.id);
        const commits = detail?.metrics.totalCommits ?? 0;
        const prs = detail?.metrics.totalPRs ?? 0;
        const issues = detail?.metrics.totalIssues ?? 0;
        const totalActivity = commits + prs + issues;

        return {
            id: project.id,
            name: project.name,
            category: project.category,
            commits,
            prs,
            issues,
            totalActivity,
        };
    }).sort((a, b) => b.totalActivity - a.totalActivity);

    const totals = projectBreakdowns.reduce(
        (acc, item) => ({
            commits: acc.commits + item.commits,
            prs: acc.prs + item.prs,
            issues: acc.issues + item.issues,
        }),
        { commits: 0, prs: 0, issues: 0 },
    );

    const maxActivity = Math.max(...projectBreakdowns.map((item) => item.totalActivity), 1);

    const statCards = [
        { label: 'Total Commits', value: totals.commits },
        { label: 'Total Pull Requests', value: totals.prs },
        { label: 'Total Issues', value: totals.issues },
        { label: 'Tracked Projects', value: projectBreakdowns.length },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">Platform Analytics</h1>
                <p className="mt-1 text-sm text-neutral-400">
                    Aggregated GitHub activity across all linked AEA repositories.
                </p>
            </div>

            {/* Aggregate Stat Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {statCards.map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
                        <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">{stat.label}</p>
                        <p className="mt-3 text-3xl font-bold tracking-tight text-white tabular-nums">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Activity Volume Bar List */}
            <section className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-300">
                        Projects by Activity Volume
                    </h2>
                    <span className="text-xs text-neutral-500">Commits + PRs + Issues</span>
                </div>

                <div className="space-y-4">
                    {projectBreakdowns.map((item) => {
                        const widthPercent = Math.round((item.totalActivity / maxActivity) * 100);

                        return (
                            <div key={item.id} className="space-y-1.5">
                                <div className="flex items-center justify-between gap-4 text-sm">
                                    <div className="flex items-center gap-2 min-w-0">
                                        <span className="truncate font-medium text-neutral-100">{item.name}</span>
                                        <span className="shrink-0 text-xs text-neutral-500">({item.category})</span>
                                    </div>
                                    <span className="shrink-0 font-mono text-xs tabular-nums text-neutral-300">
                                        {item.totalActivity} total · {item.commits}c / {item.prs}pr / {item.issues}i
                                    </span>
                                </div>
                                <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-800">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-orange-600 to-amber-400"
                                        style={{ width: `${widthPercent}%` }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
