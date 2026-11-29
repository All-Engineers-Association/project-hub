'use client';

import { useState } from 'react';
import { AdminModal } from '@/components/admin/admin-modal';
import { AdminToast, useAdminToast } from '@/components/admin/admin-toast';
import { HoverBorderGradient } from '@/components/ui/hover-border-gradient';
import { MOCK_PROJECTS, type Project, type ProjectCategory, type ProjectStatus } from '@/lib/mock-data/projects';
import { cn } from '@/lib/utils';

const CATEGORIES: ProjectCategory[] = ['Web', 'AI/ML', 'Systems', 'Research'];
const STATUSES: ProjectStatus[] = ['Active', 'Completed', 'On Hold'];

const STATUS_BADGES: Record<ProjectStatus, string> = {
    Active: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    Completed: 'border-neutral-700 bg-neutral-800/80 text-neutral-300',
    'On Hold': 'border-zinc-700/80 bg-zinc-800/60 text-zinc-400',
};

export default function AdminProjectsPage() {
    const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState<ProjectCategory>('Web');
    const [status, setStatus] = useState<ProjectStatus>('Active');
    const [error, setError] = useState<string | null>(null);

    const { message, showToast, dismissToast } = useAdminToast();

    function openAddModal() {
        setEditingId(null);
        setName('');
        setDescription('');
        setCategory('Web');
        setStatus('Active');
        setError(null);
        setModalOpen(true);
    }

    function openEditModal(project: Project) {
        setEditingId(project.id);
        setName(project.name);
        setDescription(project.description);
        setCategory(project.category);
        setStatus(project.status);
        setError(null);
        setModalOpen(true);
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!name.trim() || !description.trim()) {
            setError('Project name and description are required.');
            return;
        }

        if (editingId) {
            setProjects((prev) =>
                prev.map((p) =>
                    p.id === editingId
                        ? {
                              ...p,
                              name: name.trim(),
                              description: description.trim(),
                              category,
                              status,
                          }
                        : p,
                ),
            );
            showToast(`Updated "${name.trim()}"`);
        } else {
            const newProject: Project = {
                id: String(Date.now()),
                name: name.trim(),
                description: description.trim(),
                category,
                status,
                techStack: ['TypeScript'],
                createdAt: new Date().toISOString().slice(0, 10),
            };
            setProjects((prev) => [newProject, ...prev]);
            showToast(`Added "${newProject.name}"`);
        }

        setModalOpen(false);
    }

    function handleToggleArchive(project: Project) {
        const nextStatus: ProjectStatus = project.status === 'On Hold' ? 'Active' : 'On Hold';
        setProjects((prev) => prev.map((p) => (p.id === project.id ? { ...p, status: nextStatus } : p)));
        showToast(nextStatus === 'On Hold' ? `Archived "${project.name}"` : `Restored "${project.name}"`);
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Manage Projects</h1>
                    <p className="mt-1 text-sm text-neutral-400">
                        Create, edit, and archive AEA projects in the directory.
                    </p>
                </div>

                <HoverBorderGradient onClick={openAddModal}>
                    <span>+ Add Project</span>
                </HoverBorderGradient>
            </div>

            {/* Projects Table */}
            <div className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-900/50">
                <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="border-b border-neutral-800 bg-neutral-900/90 text-xs uppercase tracking-wider text-neutral-400">
                        <tr>
                            <th scope="col" className="px-5 py-3.5 font-medium">
                                Project Name
                            </th>
                            <th scope="col" className="px-5 py-3.5 font-medium">
                                Category
                            </th>
                            <th scope="col" className="px-5 py-3.5 font-medium">
                                Status
                            </th>
                            <th scope="col" className="px-5 py-3.5 font-medium">
                                Created
                            </th>
                            <th scope="col" className="px-5 py-3.5 text-right font-medium">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800/80">
                        {projects.map((project) => (
                            <tr key={project.id} className="transition-colors hover:bg-neutral-900/80">
                                <td className="px-5 py-3.5 font-medium text-neutral-100">{project.name}</td>
                                <td className="px-5 py-3.5 font-mono text-xs text-neutral-400">{project.category}</td>
                                <td className="px-5 py-3.5">
                                    <span
                                        className={cn(
                                            'rounded-full border px-2.5 py-0.5 text-xs font-medium',
                                            STATUS_BADGES[project.status],
                                        )}
                                    >
                                        {project.status}
                                    </span>
                                </td>
                                <td className="px-5 py-3.5 font-mono text-xs text-neutral-400">{project.createdAt}</td>
                                <td className="px-5 py-3.5 text-right">
                                    <div className="inline-flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => openEditModal(project)}
                                            className="rounded border border-neutral-700 bg-neutral-900 px-2.5 py-1 text-xs font-medium text-neutral-200 hover:border-neutral-600 hover:text-white cursor-pointer"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleToggleArchive(project)}
                                            className="rounded border border-neutral-800 bg-neutral-950 px-2.5 py-1 text-xs font-medium text-neutral-400 hover:border-orange-500/40 hover:text-orange-300 cursor-pointer"
                                        >
                                            {project.status === 'On Hold' ? 'Restore' : 'Archive'}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add/Edit Project Modal */}
            <AdminModal
                open={modalOpen}
                title={editingId ? 'Edit Project' : 'Add Project'}
                onClose={() => setModalOpen(false)}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <p className="rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                            {error}
                        </p>
                    )}

                    <div>
                        <label htmlFor="proj-name" className="block text-xs font-medium text-neutral-300">
                            Project Name *
                        </label>
                        <input
                            id="proj-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. AEA Telemetry Agent"
                            className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label htmlFor="proj-desc" className="block text-xs font-medium text-neutral-300">
                            Description *
                        </label>
                        <textarea
                            id="proj-desc"
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Short summary of the project..."
                            className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label htmlFor="proj-category" className="block text-xs font-medium text-neutral-300">
                                Category
                            </label>
                            <select
                                id="proj-category"
                                value={category}
                                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                                className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white focus:border-orange-500/60 focus:outline-none"
                            >
                                {CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="proj-status" className="block text-xs font-medium text-neutral-300">
                                Status
                            </label>
                            <select
                                id="proj-status"
                                value={status}
                                onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                                className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white focus:border-orange-500/60 focus:outline-none"
                            >
                                {STATUSES.map((st) => (
                                    <option key={st} value={st}>
                                        {st}
                                    </option>
                                ))}
                            </select>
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
                            <span>{editingId ? 'Save Changes' : 'Create Project'}</span>
                        </HoverBorderGradient>
                    </div>
                </form>
            </AdminModal>

            <AdminToast message={message} onDismiss={dismissToast} />
        </div>
    );
}
