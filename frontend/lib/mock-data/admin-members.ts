export interface AdminMember {
    id: string;
    aeaMemberId: string;
    name: string;
    role: 'Administrator' | 'Member';
    githubUsername: string;
    projectCount: number;
}

export const MOCK_ADMIN_MEMBERS: AdminMember[] = [
    {
        id: 'm-1',
        aeaMemberId: 'AEA-2026-001',
        name: 'Sajid Ikbal',
        role: 'Administrator',
        githubUsername: 'sajidikbal',
        projectCount: 5,
    },
    {
        id: 'm-2',
        aeaMemberId: 'AEA-2026-002',
        name: 'Ayush Chowdhury',
        role: 'Administrator',
        githubUsername: 'ayushchowdhury',
        projectCount: 4,
    },
    {
        id: 'm-3',
        aeaMemberId: 'AEA-2026-003',
        name: 'Meera Nair',
        role: 'Member',
        githubUsername: 'meeranair',
        projectCount: 3,
    },
    {
        id: 'm-4',
        aeaMemberId: 'AEA-2026-004',
        name: 'Priya Kapoor',
        role: 'Member',
        githubUsername: 'priyakapoor',
        projectCount: 2,
    },
    {
        id: 'm-5',
        aeaMemberId: 'AEA-2026-005',
        name: 'Arjun Mehta',
        role: 'Member',
        githubUsername: 'arjunmehta-sys',
        projectCount: 2,
    },
    {
        id: 'm-6',
        aeaMemberId: 'AEA-2026-006',
        name: 'Devansh Patel',
        role: 'Member',
        githubUsername: 'devansh-ml',
        projectCount: 2,
    },
    {
        id: 'm-7',
        aeaMemberId: 'AEA-2026-007',
        name: 'Zoya Khan',
        role: 'Member',
        githubUsername: 'zoyakhan',
        projectCount: 1,
    },
    {
        id: 'm-8',
        aeaMemberId: 'AEA-2026-008',
        name: 'Rohan Verma',
        role: 'Member',
        githubUsername: 'rohanverma-dev',
        projectCount: 2,
    },
];
