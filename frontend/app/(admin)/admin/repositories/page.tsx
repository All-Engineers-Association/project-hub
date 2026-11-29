'use client';

import { useState } from 'react';
import { AdminModal } from '@/components/admin/admin-modal';
import { AdminToast, useAdminToast } from '@/components/admin/admin-toast';
import { HoverBorderGradient } from '@/components/ui/hover-border-gradient';
import { MOCK_ADMIN_REPOSITORIES, type AdminRepositoryLink, type SyncStatus } from '@/lib/mock-data/admin-repositories';
import { MOCK_PROJECTS } from '@/lib/mock-data/projects';
import { cn } from '@/lib/utils';

const SYNC_STATUS_BADGES: Record<SyncStatus, string> = {
    synced: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    pending: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    error: 'border-red-500/30 bg-red-500/10 text-red-300',
};

export default function AdminRepositoriesPage() {
    const [repos, setRepos] = useState<AdminRepositoryLink[]>(MOCK_ADMIN_REPOSITORIES);
    const [modalOpen, setModalOpen] = useState(false);

    const [selectedProjectId, setSelectedProjectId] = useState(MOCK_PROJECTS[0]?.id ?? '1');
    const [repoOwner, setRepoOwner] = useState('');
    const [repoName, setRepoName] = useState('');
    const [error, setError] = useState<string | null>(null);

    const { message, showToast, dismissToast } = useAdminToast();

    function handleTriggerSync(repo: AdminRepositoryLink) {
        setRepos((prev) => prev.map((r) => (r.id === repo.id ? { ...r, syncStatus: 'pending' } : r)));
        showToast(`Sync triggered for ${repo.repoOwner}/${repo.repoName}`);
    }

    function openLinkModal() {
        setSelectedProjectId(MOCK_PROJECTS[0]?.id ?? '1');
        setRepoOwner('');
        setRepoName('');
        setError(null);
        setModalOpen(true);
    }

    function handleLinkSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!repoOwner.trim() || !repoName.trim()) {
            setError('Repository owner and name are required.');
            return;
        }

        const project = MOCK_PROJECTS.find((p) => p.id === selectedProjectId);
        const projectName = project?.name ?? 'Selected Project';

        setRepos((prev) => {
            const existing = prev.find((r) => r.projectId === selectedProjectId);
            if (existing) {
                return prev.map((r) =>
                    r.projectId === selectedProjectId
                        ? {
                              ...r,
                              repoOwner: repoOwner.trim(),
                              repoName: repoName.trim(),
                              syncStatus: 'pending',
                          }
                        : r,
                );
            }
            return [
                {
                    id: `repo-${Date.now()}`,
                    projectId: selectedProjectId,
                    projectName,
                    repoOwner: repoOwner.trim(),
                    repoName: repoName.trim(),
                    lastSyncedAt: new Date().toISOString(),
                    syncStatus: 'pending',
                },
                ...prev,
            ];
        });

        showToast(`Linked ${repoOwner.trim()}/${repoName.trim()} to ${projectName}`);
        setModalOpen(false);
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Manage Repositories</h1>
                    <p className="mt-1 text-sm text-neutral-400">
                        Associate AEA projects with GitHub repositories and trigger activity syncs.
                    </p>
                </div>

                <HoverBorderGradient onClick={openLinkModal}>
                    <span>+ Link Repository</span>
                </HoverBorderGradient>
            </div>

            {/* Repositories Table */}
            <div className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-900/50">
                <table className="w-full min-w-[680px] text-left text-sm">
                    <thead className="border-b border-neutral-800 bg-neutral-900/90 text-xs uppercase tracking-wider text-neutral-400">
                        <tr>
                            <th scope="col" className="px-5 py-3.5 font-medium">
                                Project
                            </th>
                            <th scope="col" className="px-5 py-3.5 font-medium">
                                Repository
                            </th>
                            <th scope="col" className="px-5 py-3.5 font-medium">
                                Last Synced
                            </th>
                            <th scope="col" className="px-5 py-3.5 font-medium">
                                Sync Status
                            </th>
                            <th scope="col" className="px-5 py-3.5 text-right font-medium">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800/80">
                        {repos.map((repo) => (
                            <tr key={repo.id} className="transition-colors hover:bg-neutral-900/80">
                                <td className="px-5 py-3.5 font-medium text-neutral-100">{repo.projectName}</td>
                                <td className="px-5 py-3.5 font-mono text-xs text-neutral-300">
                                    {repo.repoOwner}/{repo.repoName}
                                </td>
                                <td className="px-5 py-3.5 font-mono text-xs text-neutral-400">
                                    {repo.lastSyncedAt.slice(0, 16).replace('T', ' ')} UTC
                                </td>
                                <td className="px-5 py-3.5">
                                    <span
                                        className={cn(
                                            'rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize',
                                            SYNC_STATUS_BADGES[repo.syncStatus],
                                        )}
                                    >
                                        {repo.syncStatus}
                                    </span>
                                </td>
                                <td className="px-5 py-3.5 text-right">
                                    <button
                                        type="button"
                                        onClick={() => handleTriggerSync(repo)}
                                        className="rounded border border-neutral-700 bg-neutral-900 px-3 py-1 text-xs font-medium text-neutral-200 hover:border-orange-500/40 hover:text-orange-300 transition-colors cursor-pointer"
                                    >
                                        Trigger Sync
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Link Repository Modal */}
            <AdminModal open={modalOpen} title="Link Repository" onClose={() => setModalOpen(false)}>
                <form onSubmit={handleLinkSubmit} className="space-y-4">
                    {error && (
                        <p className="rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                            {error}
                        </p>
                    )}

                    <div>
                        <label htmlFor="repo-project" className="block text-xs font-medium text-neutral-300">
                            Project
                        </label>
                        <select
                            id="repo-project"
                            value={selectedProjectId}
                            onChange={(e) => setSelectedProjectId(e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white focus:border-orange-500/60 focus:outline-none"
                        >
                            {MOCK_PROJECTS.map((project) => (
                                <option key={project.id} value={project.id}>
                                    {project.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label htmlFor="repo-owner" className="block text-xs font-medium text-neutral-300">
                                Repo Owner *
                            </label>
                            <input
                                id="repo-owner"
                                type="text"
                                value={repoOwner}
                                onChange={(e) => setRepoOwner(e.target.value)}
                                placeholder="e.g. aea-tech"
                                className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label htmlFor="repo-name" className="block text-xs font-medium text-neutral-300">
                                Repo Name *
                            </label>
                            <input
                                id="repo-name"
                                type="text"
                                value={repoName}
                                onChange={(e) => setRepoName(e.target.value)}
                                placeholder="e.g. project-hub"
                                className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={() => setModalOpen(false)}
                            className="rounded-lg border border-neutral-800 px-3.5 py-2 text-xs font-medium text-neutral-300 hover:bg-neutral-900 cursor-pointer"
                        >
                            Cancel
                        </button>
                        <HoverBorderGradient type="submit">
                            <span>Save Link</span>
                        </HoverBorderGradient>
                    </div>
                </form>
            </AdminModal>

            <AdminToast message={message} onDismiss={dismissToast} />
        </div>
    );
}
