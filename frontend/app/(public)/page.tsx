import { ProjectDirectory } from '@/components/directory/project-directory';
import { Spotlight } from '@/components/ui/spotlight';
import { MOCK_PROJECTS } from '@/lib/mock-data/projects';

export default function PublicDirectoryPage() {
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
            <ProjectDirectory projects={MOCK_PROJECTS} />
        </div>
    );
}
