import Link from 'next/link';
import { MOCK_ADMIN_MEMBERS } from '@/lib/mock-data/admin-members';
import { MOCK_ADMIN_REPOSITORIES } from '@/lib/mock-data/admin-repositories';
import { MOCK_PROJECTS } from '@/lib/mock-data/projects';

export default function AdminOverviewPage() {
    const latestSyncIso = MOCK_ADMIN_REPOSITORIES.reduce(
        (latest, repo) => (repo.lastSyncedAt > latest ? repo.lastSyncedAt : latest),
        '',
    );

    const formattedLastSync = latestSyncIso ? new Date(latestSyncIso).toUTCString().replace('GMT', 'UTC') : 'Never';

    const summaryCards = [
        {
            label: 'Total Projects',
            value: MOCK_PROJECTS.length,
            href: '/admin/projects',
            linkLabel: 'Manage projects',
        },
        {
            label: 'Total Members',
            value: MOCK_ADMIN_MEMBERS.length,
            href: '/admin/members',
            linkLabel: 'Manage members',
        },
        {
            label: 'Repositories Linked',
            value: MOCK_ADMIN_REPOSITORIES.length,
            href: '/admin/repositories',
            linkLabel: 'Manage repositories',
        },
        {
            label: 'Last Sync Across Repos',
            value: formattedLastSync,
            href: '/admin/repositories',
            linkLabel: 'View sync status',
            isDate: true,
        },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">Admin Overview</h1>
                <p className="mt-1 text-sm text-neutral-400">
                    Platform summary and quick access to AEA Project Hub administration.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {summaryCards.map((card) => (
                    <div
                        key={card.label}
                        className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/60 p-5"
                    >
                        <div>
                            <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                                {card.label}
                            </p>
                            <p
                                className={
                                    card.isDate
                                        ? 'mt-3 text-sm font-medium text-neutral-100'
                                        : 'mt-3 text-3xl font-bold tracking-tight text-white tabular-nums'
                                }
                            >
                                {card.value}
                            </p>
                        </div>
                        <Link
                            href={card.href}
                            className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-orange-400 hover:text-orange-300 transition-colors"
                        >
                            <span>{card.linkLabel}</span>
                            <span aria-hidden="true">&rarr;</span>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
