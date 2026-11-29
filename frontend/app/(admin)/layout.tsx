import Link from 'next/link';
import type { ReactNode } from 'react';
import { LogoutButton } from '@/components/auth/logout-button';

const adminLinks = [
    { href: '/admin', label: 'Overview' },
    { href: '/admin/projects', label: 'Projects' },
    { href: '/admin/members', label: 'Members' },
    { href: '/admin/repositories', label: 'Repositories' },
    { href: '/admin/analytics', label: 'Analytics' },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col bg-neutral-950 text-neutral-100">
            <header className="sticky top-0 z-40 border-b border-orange-500/30 bg-neutral-950/95 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <Link
                            href="/admin"
                            className="flex items-center gap-2 text-base font-semibold tracking-tight text-white hover:text-orange-400 transition-colors"
                        >
                            <span>AEA Project Hub</span>
                        </Link>
                        <span className="rounded border border-orange-500/50 bg-orange-500/20 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-orange-300">
                            Admin
                        </span>
                    </div>

                    <nav className="flex items-center gap-4 overflow-x-auto text-sm font-medium">
                        {adminLinks.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="whitespace-nowrap text-neutral-300 hover:text-orange-400 transition-colors"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <span className="h-4 w-px bg-neutral-800" aria-hidden="true" />
                        <Link
                            href="/"
                            className="whitespace-nowrap text-xs text-neutral-400 hover:text-white transition-colors"
                        >
                            Public Site
                        </Link>
                        <LogoutButton className="px-2.5 py-1 text-xs" />
                    </nav>
                </div>
            </header>

            <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
        </div>
    );
}
