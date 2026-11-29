'use client';

import { useState } from 'react';
import { AdminModal } from '@/components/admin/admin-modal';
import { AdminToast, useAdminToast } from '@/components/admin/admin-toast';
import { HoverBorderGradient } from '@/components/ui/hover-border-gradient';
import { MOCK_ADMIN_MEMBERS, type AdminMember } from '@/lib/mock-data/admin-members';

export default function AdminMembersPage() {
    const [members, setMembers] = useState<AdminMember[]>(MOCK_ADMIN_MEMBERS);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [name, setName] = useState('');
    const [aeaMemberId, setAeaMemberId] = useState('');
    const [role, setRole] = useState<'Member' | 'Administrator'>('Member');
    const [githubUsername, setGithubUsername] = useState('');
    const [error, setError] = useState<string | null>(null);

    const { message, showToast, dismissToast } = useAdminToast();

    function openAddModal() {
        setEditingId(null);
        setName('');
        setAeaMemberId('');
        setRole('Member');
        setGithubUsername('');
        setError(null);
        setModalOpen(true);
    }

    function openEditModal(member: AdminMember) {
        setEditingId(member.id);
        setName(member.name);
        setAeaMemberId(member.aeaMemberId);
        setRole(member.role);
        setGithubUsername(member.githubUsername);
        setError(null);
        setModalOpen(true);
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!name.trim() || !aeaMemberId.trim() || !githubUsername.trim()) {
            setError('Name, AEA Member ID, and GitHub username are required.');
            return;
        }

        const cleanGithub = githubUsername.trim().replace(/^@/, '');

        if (editingId) {
            setMembers((prev) =>
                prev.map((m) =>
                    m.id === editingId
                        ? {
                              ...m,
                              name: name.trim(),
                              aeaMemberId: aeaMemberId.trim(),
                              role,
                              githubUsername: cleanGithub,
                          }
                        : m,
                ),
            );
            showToast(`Updated member "${name.trim()}"`);
        } else {
            const newMember: AdminMember = {
                id: `m-${Date.now()}`,
                name: name.trim(),
                aeaMemberId: aeaMemberId.trim(),
                role,
                githubUsername: cleanGithub,
                projectCount: 0,
            };
            setMembers((prev) => [newMember, ...prev]);
            showToast(`Added member "${newMember.name}"`);
        }

        setModalOpen(false);
    }

    function handleRemove(member: AdminMember) {
        setMembers((prev) => prev.filter((m) => m.id !== member.id));
        showToast(`Removed "${member.name}"`);
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Manage Members</h1>
                    <p className="mt-1 text-sm text-neutral-400">
                        Manage AEA member accounts, roles, and assigned GitHub usernames.
                    </p>
                </div>

                <HoverBorderGradient onClick={openAddModal}>
                    <span>+ Add Member</span>
                </HoverBorderGradient>
            </div>

            {/* Members Table */}
            <div className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-900/50">
                <table className="w-full min-w-[680px] text-left text-sm">
                    <thead className="border-b border-neutral-800 bg-neutral-900/90 text-xs uppercase tracking-wider text-neutral-400">
                        <tr>
                            <th scope="col" className="px-5 py-3.5 font-medium">
                                Name
                            </th>
                            <th scope="col" className="px-5 py-3.5 font-medium">
                                AEA Member ID
                            </th>
                            <th scope="col" className="px-5 py-3.5 font-medium">
                                Role
                            </th>
                            <th scope="col" className="px-5 py-3.5 font-medium">
                                GitHub
                            </th>
                            <th scope="col" className="px-5 py-3.5 text-right font-medium">
                                Projects
                            </th>
                            <th scope="col" className="px-5 py-3.5 text-right font-medium">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800/80">
                        {members.map((member) => (
                            <tr key={member.id} className="transition-colors hover:bg-neutral-900/80">
                                <td className="px-5 py-3.5 font-medium text-neutral-100">{member.name}</td>
                                <td className="px-5 py-3.5 font-mono text-xs text-neutral-300">{member.aeaMemberId}</td>
                                <td className="px-5 py-3.5">
                                    <span
                                        className={
                                            member.role === 'Administrator'
                                                ? 'rounded-full border border-orange-500/40 bg-orange-500/15 px-2.5 py-0.5 text-xs font-medium text-orange-300'
                                                : 'rounded-full border border-neutral-700 bg-neutral-800/80 px-2.5 py-0.5 text-xs font-medium text-neutral-300'
                                        }
                                    >
                                        {member.role}
                                    </span>
                                </td>
                                <td className="px-5 py-3.5 font-mono text-xs text-neutral-400">
                                    @{member.githubUsername}
                                </td>
                                <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-neutral-200">
                                    {member.projectCount}
                                </td>
                                <td className="px-5 py-3.5 text-right">
                                    <div className="inline-flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => openEditModal(member)}
                                            className="rounded border border-neutral-700 bg-neutral-900 px-2.5 py-1 text-xs font-medium text-neutral-200 hover:border-neutral-600 hover:text-white cursor-pointer"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleRemove(member)}
                                            className="rounded border border-neutral-800 bg-neutral-950 px-2.5 py-1 text-xs font-medium text-neutral-400 hover:border-red-500/40 hover:text-red-300 cursor-pointer"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add/Edit Member Modal */}
            <AdminModal
                open={modalOpen}
                title={editingId ? 'Edit Member' : 'Add Member'}
                onClose={() => setModalOpen(false)}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <p className="rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                            {error}
                        </p>
                    )}

                    <div>
                        <label htmlFor="mem-name" className="block text-xs font-medium text-neutral-300">
                            Full Name *
                        </label>
                        <input
                            id="mem-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Ananya Sen"
                            className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label htmlFor="mem-id" className="block text-xs font-medium text-neutral-300">
                                AEA Member ID *
                            </label>
                            <input
                                id="mem-id"
                                type="text"
                                value={aeaMemberId}
                                onChange={(e) => setAeaMemberId(e.target.value)}
                                placeholder="AEA-2026-009"
                                className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label htmlFor="mem-role" className="block text-xs font-medium text-neutral-300">
                                Role
                            </label>
                            <select
                                id="mem-role"
                                value={role}
                                onChange={(e) => setRole(e.target.value as 'Member' | 'Administrator')}
                                className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white focus:border-orange-500/60 focus:outline-none"
                            >
                                <option value="Member">Member</option>
                                <option value="Administrator">Administrator</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="mem-github" className="block text-xs font-medium text-neutral-300">
                            GitHub Username *
                        </label>
                        <input
                            id="mem-github"
                            type="text"
                            value={githubUsername}
                            onChange={(e) => setGithubUsername(e.target.value)}
                            placeholder="e.g. ananyasen"
                            className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none"
                        />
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
                            <span>{editingId ? 'Save Changes' : 'Add Member'}</span>
                        </HoverBorderGradient>
                    </div>
                </form>
            </AdminModal>

            <AdminToast message={message} onDismiss={dismissToast} />
        </div>
    );
}
