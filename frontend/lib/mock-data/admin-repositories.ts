import { MOCK_PROJECTS } from './projects';
import { getProjectDetailById } from './projects-detail';

export type SyncStatus = 'synced' | 'pending' | 'error';

export interface AdminRepositoryLink {
    id: string;
    projectId: string;
    projectName: string;
    repoOwner: string;
    repoName: string;
    lastSyncedAt: string;
    syncStatus: SyncStatus;
}

const SYNC_STATES: SyncStatus[] = ['synced', 'synced', 'synced', 'pending', 'synced', 'error', 'synced', 'pending'];

const SYNC_TIMESTAMPS = [
    '2026-11-29T12:15:00Z',
    '2026-11-29T11:45:00Z',
    '2026-11-29T10:30:00Z',
    '2026-11-28T22:10:00Z',
    '2026-11-27T16:00:00Z',
    '2026-11-25T09:20:00Z',
    '2026-11-28T14:40:00Z',
    '2026-11-26T18:05:00Z',
];

export const MOCK_ADMIN_REPOSITORIES: AdminRepositoryLink[] = MOCK_PROJECTS.map((project, index) => {
    const detail = getProjectDetailById(project.id);
    return {
        id: `repo-${project.id}`,
        projectId: project.id,
        projectName: project.name,
        repoOwner: detail?.repoOwner ?? 'aea-tech',
        repoName: detail?.repoName ?? project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        lastSyncedAt: SYNC_TIMESTAMPS[index] ?? '2026-11-28T12:00:00Z',
        syncStatus: SYNC_STATES[index] ?? 'synced',
    };
});
