import Link from 'next/link';
import type { ReactNode } from 'react';

export default function MemberLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col bg-neutral-950 text-neutral-100">
            <header className="sticky top-0 z-40 border-b border-neutral-800 bg-neutral-900/90 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <Link
                            href="/dashboard"
                            className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white hover:text-orange-400 transition-colors"
                        >
                            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-orange-500/15 border border-orange-500/40 text-xs font-bold text-orange-400">
                                AEA
                            </span>
                            <span>AEA Project Hub</span>
                        </Link>
                        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
                            Member
                        </span>
                    </div>

                    <nav className="flex items-center gap-5 text-sm font-medium">
                        <Link href="/" className="text-neutral-400 hover:text-white transition-colors">
                            Public Directory
                        </Link>
                        <Link href="/dashboard" className="text-orange-400 hover:text-orange-300 transition-colors">
                            My Dashboard
                        </Link>
                        <button
                            type="button"
                            title="Auth sign-out will be wired in a later step"
                            className="rounded-md border border-neutral-700 bg-neutral-800/80 px-3 py-1.5 text-neutral-300 hover:border-neutral-600 hover:text-white transition-colors cursor-pointer"
                        >
                            Log out
                        </button>
                    </nav>
                </div>
            </header>

            <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
        </div>
    );
}
