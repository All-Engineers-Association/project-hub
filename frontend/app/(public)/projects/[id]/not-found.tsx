import Link from 'next/link';

export default function ProjectNotFound() {
    return (
        <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
            <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-mono uppercase tracking-wider text-orange-400">
                404 · Not Found
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">Project not found</h1>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                The project you are looking for does not exist or may have been removed from the AEA Project Directory.
            </p>
            <Link
                href="/"
                className="mt-6 rounded-lg border border-orange-500/40 bg-orange-500/15 px-4 py-2 text-sm font-medium text-orange-300 hover:bg-orange-500/25 hover:text-orange-200 transition-colors"
            >
                Back to Project Directory
            </Link>
        </section>
    );
}
