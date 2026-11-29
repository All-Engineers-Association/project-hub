import Link from 'next/link';
import type { ReactNode } from 'react';

export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col bg-neutral-950 text-neutral-100">
            <header className="sticky top-0 z-40 border-b border-neutral-800/80 bg-neutral-950/85 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white hover:text-orange-400 transition-colors"
                    >
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-orange-500/15 border border-orange-500/40 text-xs font-bold text-orange-400">
                            AEA
                        </span>
                        <span>AEA Project Hub</span>
                    </Link>

                    <nav className="flex items-center gap-6 text-sm font-medium">
                        <Link href="/" className="text-neutral-300 hover:text-white transition-colors">
                            Home
                        </Link>
                        <Link
                            href="/login"
                            title="Authentication coming soon"
                            className="rounded-md border border-orange-500/40 bg-orange-500/10 px-3.5 py-1.5 text-orange-400 hover:bg-orange-500/20 hover:text-orange-300 transition-colors"
                        >
                            Login
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="flex-1">{children}</main>
        </div>
    );
}
