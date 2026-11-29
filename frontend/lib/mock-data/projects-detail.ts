import { MOCK_PROJECTS, type Project } from './projects';

export type ActivityType = 'commit' | 'pr' | 'issue';

export interface GitHubActivityEntry {
    type: ActivityType;
    authorGithub: string;
    message: string;
    occurredAt: string;
}

export interface ProjectContributor {
    name: string;
    githubUsername: string;
    commitCount: number;
}

export interface ProjectMetrics {
    totalCommits: number;
    totalPRs: number;
    totalIssues: number;
    contributorCount: number;
}

export interface ProjectDetail extends Project {
    repoOwner: string;
    repoName: string;
    metrics: ProjectMetrics;
    recentActivity: GitHubActivityEntry[];
    contributors: ProjectContributor[];
}

const PROJECT_DETAILS_BY_ID: Record<string, Omit<ProjectDetail, keyof Project>> = {
    '1': {
        repoOwner: 'aea-tech',
        repoName: 'aea-project-hub',
        metrics: {
            totalCommits: 342,
            totalPRs: 48,
            totalIssues: 29,
            contributorCount: 5,
        },
        contributors: [
            { name: 'Sajid Ikbal', githubUsername: 'sajidikbal', commitCount: 128 },
            {
                name: 'Ayush Chowdhury',
                githubUsername: 'ayushchowdhury',
                commitCount: 114,
            },
            { name: 'Meera Nair', githubUsername: 'meeranair', commitCount: 52 },
            { name: 'Rohan Verma', githubUsername: 'rohanverma-dev', commitCount: 31 },
            { name: 'Ananya Sen', githubUsername: 'ananyasen', commitCount: 17 },
        ],
        recentActivity: [
            {
                type: 'pr',
                authorGithub: 'ayushchowdhury',
                message: 'feat(frontend): add Public Project Directory with Bento Grid',
                occurredAt: '2026-11-29T11:30:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'sajidikbal',
                message: 'feat(backend): configure Fastify adapter and health check',
                occurredAt: '2026-11-28T19:15:00Z',
            },
            {
                type: 'issue',
                authorGithub: 'meeranair',
                message: 'Handle GitHub REST API 403/429 rate-limit backoff gracefully',
                occurredAt: '2026-11-27T14:40:00Z',
            },
            {
                type: 'pr',
                authorGithub: 'sajidikbal',
                message: 'chore(repo): initialize pnpm workspace monorepo',
                occurredAt: '2026-11-26T16:05:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'rohanverma-dev',
                message: 'docs(schema): add Supabase RLS policy notes to migration',
                occurredAt: '2026-11-25T10:20:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'ayushchowdhury',
                message: 'style(theme): define dark-and-ember tokens in globals.css',
                occurredAt: '2026-11-23T21:10:00Z',
            },
            {
                type: 'issue',
                authorGithub: 'ananyasen',
                message: 'Support filtering projects by multiple tech stack tags',
                occurredAt: '2026-11-21T09:45:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'meeranair',
                message: 'test(auth): add unit specs for RolesGuard decorator',
                occurredAt: '2026-11-19T17:30:00Z',
            },
        ],
    },
    '2': {
        repoOwner: 'aea-ai',
        repoName: 'ember-rag-assistant',
        metrics: {
            totalCommits: 215,
            totalPRs: 34,
            totalIssues: 19,
            contributorCount: 4,
        },
        contributors: [
            { name: 'Priya Kapoor', githubUsername: 'priyakapoor', commitCount: 94 },
            { name: 'Devansh Patel', githubUsername: 'devansh-ml', commitCount: 68 },
            { name: 'Kabir Das', githubUsername: 'kabirdas', commitCount: 35 },
            { name: 'Nisha Rao', githubUsername: 'nisharao', commitCount: 18 },
        ],
        recentActivity: [
            {
                type: 'pr',
                authorGithub: 'priyakapoor',
                message: 'feat(retrieval): hybrid BM25 + pgvector reranking pipeline',
                occurredAt: '2026-11-28T15:20:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'devansh-ml',
                message: 'fix(chunker): preserve markdown code fences during splitting',
                occurredAt: '2026-11-27T11:05:00Z',
            },
            {
                type: 'issue',
                authorGithub: 'kabirdas',
                message: 'Citation links break when RFC filename contains spaces',
                occurredAt: '2026-11-25T18:45:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'nisharao',
                message: 'chore(docker): pin pgvector image to 0.7.4',
                occurredAt: '2026-11-23T09:15:00Z',
            },
            {
                type: 'pr',
                authorGithub: 'devansh-ml',
                message: 'feat(eval): add faithfulness & recall@5 evaluation script',
                occurredAt: '2026-11-20T14:00:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'priyakapoor',
                message: 'refactor(api): stream SSE tokens from FastAPI endpoint',
                occurredAt: '2026-11-17T20:10:00Z',
            },
            {
                type: 'issue',
                authorGithub: 'nisharao',
                message: 'Add ingestion CLI flag for incremental folder sync',
                occurredAt: '2026-11-14T12:30:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'kabirdas',
                message: 'docs(readme): add local embedding model setup guide',
                occurredAt: '2026-11-10T08:50:00Z',
            },
        ],
    },
    '3': {
        repoOwner: 'aea-systems',
        repoName: 'telemetry-mesh',
        metrics: {
            totalCommits: 189,
            totalPRs: 27,
            totalIssues: 14,
            contributorCount: 3,
        },
        contributors: [
            { name: 'Arjun Mehta', githubUsername: 'arjunmehta-sys', commitCount: 102 },
            { name: 'Zoya Khan', githubUsername: 'zoyakhan', commitCount: 59 },
            { name: 'Vikram Joshi', githubUsername: 'vikramj', commitCount: 28 },
        ],
        recentActivity: [
            {
                type: 'commit',
                authorGithub: 'arjunmehta-sys',
                message: 'perf(ringbuf): reduce eBPF perf event polling latency',
                occurredAt: '2026-11-29T06:40:00Z',
            },
            {
                type: 'pr',
                authorGithub: 'zoyakhan',
                message: 'feat(grpc): batch metric frames before upstream flush',
                occurredAt: '2026-11-26T22:15:00Z',
            },
            {
                type: 'issue',
                authorGithub: 'vikramj',
                message: 'ARM64 kernel 6.8 verifier rejects tracepoint BTF offset',
                occurredAt: '2026-11-24T13:10:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'arjunmehta-sys',
                message: 'fix(agent): handle SIGTERM cleanly and drain channel',
                occurredAt: '2026-11-21T16:50:00Z',
            },
            {
                type: 'pr',
                authorGithub: 'vikramj',
                message: 'chore(ci): add cross-compile target for aarch64-unknown-linux-musl',
                occurredAt: '2026-11-18T11:20:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'zoyakhan',
                message: 'feat(prom): expose /metrics histogram for syscall duration',
                occurredAt: '2026-11-15T19:05:00Z',
            },
            {
                type: 'issue',
                authorGithub: 'arjunmehta-sys',
                message: 'Document CAP_BPF requirement for non-root execution',
                occurredAt: '2026-11-11T10:00:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'zoyakhan',
                message: 'test(mesh): add integration test with mock gRPC collector',
                occurredAt: '2026-11-08T14:35:00Z',
            },
        ],
    },
};

function buildFallbackDetail(project: Project): Omit<ProjectDetail, keyof Project> {
    const slug = project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return {
        repoOwner: 'aea-tech',
        repoName: slug,
        metrics: {
            totalCommits: 96,
            totalPRs: 16,
            totalIssues: 11,
            contributorCount: 3,
        },
        contributors: [
            { name: 'Sajid Ikbal', githubUsername: 'sajidikbal', commitCount: 48 },
            {
                name: 'Ayush Chowdhury',
                githubUsername: 'ayushchowdhury',
                commitCount: 32,
            },
            { name: 'Meera Nair', githubUsername: 'meeranair', commitCount: 16 },
        ],
        recentActivity: [
            {
                type: 'pr',
                authorGithub: 'sajidikbal',
                message: `chore(${slug}): tag v1.0 release and archive milestone`,
                occurredAt: '2026-10-15T14:00:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'ayushchowdhury',
                message: `docs(${slug}): finalize architecture notes and setup steps`,
                occurredAt: '2026-10-10T11:30:00Z',
            },
            {
                type: 'issue',
                authorGithub: 'meeranair',
                message: `Verify reproducible build environment for ${project.name}`,
                occurredAt: '2026-10-04T09:20:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'sajidikbal',
                message: `test(${slug}): add regression suite for core pipeline`,
                occurredAt: '2026-09-28T16:45:00Z',
            },
            {
                type: 'pr',
                authorGithub: 'meeranair',
                message: `fix(${slug}): resolve edge-case config parsing error`,
                occurredAt: '2026-09-21T13:10:00Z',
            },
            {
                type: 'commit',
                authorGithub: 'ayushchowdhury',
                message: `feat(${slug}): initial module implementation`,
                occurredAt: '2026-09-12T10:00:00Z',
            },
        ],
    };
}

export function getProjectDetailById(id: string): ProjectDetail | null {
    const base = MOCK_PROJECTS.find((project) => project.id === id);
    if (!base) return null;

    const extra = PROJECT_DETAILS_BY_ID[id] ?? buildFallbackDetail(base);
    return {
        ...base,
        ...extra,
    };
}
