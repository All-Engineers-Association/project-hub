export type ProjectCategory = 'Web' | 'AI/ML' | 'Systems' | 'Research';
export type ProjectStatus = 'Active' | 'Completed' | 'On Hold';

export interface Project {
    id: string;
    name: string;
    description: string;
    category: ProjectCategory;
    status: ProjectStatus;
    techStack: string[];
    createdAt: string;
}

export const MOCK_PROJECTS: Project[] = [
    {
        id: '1',
        name: 'AEA Project Hub',
        description:
            'Centralised digital platform for discovering AEA engineering projects, aggregating GitHub commits, PRs, and issues, and recognising member contributions.',
        category: 'Web',
        status: 'Active',
        techStack: ['Next.js', 'NestJS', 'TypeScript', 'Supabase', 'Tailwind CSS'],
        createdAt: '2026-10-12',
    },
    {
        id: '2',
        name: 'EmberRAG Assistant',
        description:
            'Retrieval-augmented generation pipeline tailored for internal AEA technical RFCs, lab manuals, and onboarding documentation with citation tracking.',
        category: 'AI/ML',
        status: 'Active',
        techStack: ['Python', 'FastAPI', 'pgvector', 'LangChain', 'Docker'],
        createdAt: '2026-08-24',
    },
    {
        id: '3',
        name: 'Telemetry Mesh',
        description:
            'Lightweight distributed observability agent collecting host metrics and eBPF syscall traces from student cluster nodes with low memory overhead.',
        category: 'Systems',
        status: 'Active',
        techStack: ['Rust', 'eBPF', 'gRPC', 'Prometheus', 'Linux'],
        createdAt: '2026-07-05',
    },
    {
        id: '4',
        name: 'CircuitVision',
        description:
            'Computer vision model and web annotation tool that detects solder defects and missing SMD components on custom PCB prototypes.',
        category: 'AI/ML',
        status: 'Completed',
        techStack: ['PyTorch', 'YOLOv8', 'React', 'ONNX', 'OpenCV'],
        createdAt: '2026-03-18',
    },
    {
        id: '5',
        name: 'Campus Grid Simulator',
        description:
            'Discrete-event simulation of microgrid battery storage and solar load balancing across campus buildings under variable tariff schedules.',
        category: 'Research',
        status: 'Completed',
        techStack: ['Julia', 'Python', 'NumPy', 'Plotly'],
        createdAt: '2026-01-30',
    },
    {
        id: '6',
        name: 'ForgeCI Runner',
        description:
            'Ephemeral Firecracker microVM runner orchestrator for isolated pull-request builds with sub-second cold start times.',
        category: 'Systems',
        status: 'On Hold',
        techStack: ['Go', 'Firecracker', 'KVM', 'Redis'],
        createdAt: '2026-05-14',
    },
    {
        id: '7',
        name: 'AEA Event Portal',
        description:
            'Public registration, workshop check-in, and QR badge generation portal for annual engineering hackathons and tech talks.',
        category: 'Web',
        status: 'Completed',
        techStack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma'],
        createdAt: '2025-11-09',
    },
    {
        id: '8',
        name: 'Sparse Attention Bench',
        description:
            'Benchmark suite evaluating block-sparse and sliding-window attention kernels on long-context code completion tasks.',
        category: 'Research',
        status: 'On Hold',
        techStack: ['CUDA', 'Triton', 'PyTorch', 'C++'],
        createdAt: '2026-06-02',
    },
];
