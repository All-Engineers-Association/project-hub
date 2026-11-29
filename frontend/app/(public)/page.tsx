import { Suspense } from 'react';
import { ProjectDirectory, type DirectoryProject } from '@/components/directory/project-directory';
import { Spotlight } from '@/components/ui/spotlight';
import { apiFetch } from '@/lib/api';
import type { ProjectCategory, ProjectStatus } from '@/lib/mock-data/projects';

type SearchParamsInput = Promise<{
    search?: string;
    category?: string;
    status?: string;
}>;

const VALID_CATEGORIES = new Set<ProjectCategory>(['Web', 'AI/ML', 'Systems', 'Research']);
const VALID_STATUSES = new Set<ProjectStatus>(['Active', 'Completed', 'On Hold']);

async function DirectoryResults({ searchParams }: { searchParams: SearchParamsInput }) {
    const resolved = await searchParams;
    const search = resolved.search?.trim() ?? '';
    const category = VALID_CATEGORIES.has(resolved.category as ProjectCategory)
        ? (resolved.category as ProjectCategory)
        : 'All';
    const status = VALID_STATUSES.has(resolved.status as ProjectStatus) ? (resolved.status as ProjectStatus) : 'All';

    const query = new URLSearchParams();
    if (search) query.set('search', search);
    if (category !== 'All') query.set('category', category);
    if (status !== 'All') query.set('status', status);

    let projects: DirectoryProject[] = [];
    let loadError = false;

    try {
        const qs = query.toString();
        const res = await apiFetch(qs ? `/projects?${qs}` : '/projects', { cache: 'no-store' });
        if (res.ok) {
            projects = (await res.json()) as DirectoryProject[];
        } else {
            loadError = true;
        }
    } catch {
        loadError = true;
    }

    return (
        <ProjectDirectory
            projects={projects}
            initialSearch={search}
            initialCategory={category}
            initialStatus={status}
            loadError={loadError}
        />
    );
}

export default function PublicDirectoryPage({ searchParams }: { searchParams: SearchParamsInput }) {
    return (
        <div className="relative overflow-hidden">
            {/* Hero Section */}
            <section className="relative flex flex-col items-center justify-center px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
                <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#f97316" />

                <div className="relative z-10 mx-auto max-w-3xl">
                    <h1 className="bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl">
                        AEA Project Hub
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl text-base text-neutral-400 sm:text-lg">
                        Discover All Engineers Association projects, explore live tech stacks, and track GitHub
                        development activity across teams.
                    </p>
                </div>
            </section>

            {/* Search, Filters & Project Grid */}
            <Suspense
                fallback={
                    <div className="mx-auto max-w-7xl px-4 pb-16 text-sm text-neutral-400 sm:px-6 lg:px-8">
                        Loading projects…
                    </div>
                }
            >
                <DirectoryResults searchParams={searchParams} />
            </Suspense>
        </div>
    );
}
