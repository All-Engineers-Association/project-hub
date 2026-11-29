import { MOCK_PROJECTS } from './projects';
import { getProjectDetailById } from './projects-detail';

export interface MemberProjectContribution {
    projectId: string;
    projectName: string;
    projectRole: string;
    commits: number;
    prs: number;
    issues: number;
}

export interface MemberProfile {
    name: string;
    aeaMemberId: string;
    githubUsername: string;
    role: string;
    totals: {
        totalCommits: number;
        totalPRs: number;
        totalIssues: number;
    };
    projects: MemberProjectContribution[];
}

export interface PublicMemberProfile {
    name: string;
    githubUsername: string;
    role: string;
    totalCommits: number;
    projects: Array<{
        projectId: string;
        projectName: string;
        category: string;
        status: string;
        commitCount: number;
    }>;
}

export const MOCK_CURRENT_MEMBER: MemberProfile = {
    name: 'Ayush Chowdhury',
    aeaMemberId: 'AEA-2026-002',
    githubUsername: 'ayushchowdhury',
    role: 'Tech Co-Lead · Full-Stack Developer',
    totals: {
        totalCommits: 194,
        totalPRs: 29,
        totalIssues: 16,
    },
    projects: [
        {
            projectId: '1',
            projectName: 'AEA Project Hub',
            projectRole: 'Tech Co-Lead',
            commits: 114,
            prs: 16,
            issues: 8,
        },
        {
            projectId: '7',
            projectName: 'AEA Event Portal',
            projectRole: 'Lead Developer',
            commits: 42,
            prs: 7,
            issues: 4,
        },
        {
            projectId: '4',
            projectName: 'CircuitVision',
            projectRole: 'Frontend Contributor',
            commits: 24,
            prs: 4,
            issues: 3,
        },
        {
            projectId: '2',
            projectName: 'EmberRAG Assistant',
            projectRole: 'Contributor',
            commits: 14,
            prs: 2,
            issues: 1,
        },
    ],
};

const MEMBER_ROLES: Record<string, string> = {
    sajidikbal: 'Tech Lead · Systems & Backend',
    ayushchowdhury: 'Tech Co-Lead · Full-Stack Developer',
    meeranair: 'Backend & API Engineer',
    'rohanverma-dev': 'Database & Infrastructure Engineer',
    ananyasen: 'Frontend & UI Engineer',
    priyakapoor: 'ML Systems Lead',
    'devansh-ml': 'AI/ML Engineer',
    kabirdas: 'Backend Engineer',
    nisharao: 'DevOps & Data Engineer',
    'arjunmehta-sys': 'Systems & Kernel Engineer',
    zoyakhan: 'Distributed Systems Engineer',
    vikramj: 'Embedded & Linux Engineer',
};

export function getPublicMemberProfile(username: string): PublicMemberProfile | null {
    const normalized = username.toLowerCase();
    let resolvedName: string | null = null;
    let totalCommits = 0;
    const projects: PublicMemberProfile['projects'] = [];

    for (const project of MOCK_PROJECTS) {
        const detail = getProjectDetailById(project.id);
        if (!detail) continue;

        const match = detail.contributors.find((c) => c.githubUsername.toLowerCase() === normalized);
        if (match) {
            resolvedName = match.name;
            totalCommits += match.commitCount;
            projects.push({
                projectId: project.id,
                projectName: project.name,
                category: project.category,
                status: project.status,
                commitCount: match.commitCount,
            });
        }
    }

    if (!resolvedName) return null;

    projects.sort((a, b) => b.commitCount - a.commitCount);

    return {
        name: resolvedName,
        githubUsername: normalized,
        role: MEMBER_ROLES[normalized] ?? 'AEA Engineer',
        totalCommits,
        projects,
    };
}
