'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { LogoutButton } from '@/components/auth/logout-button';
import { Skeleton } from '@/components/ui/skeleton';
import { createClient } from '@/lib/supabase/client';

export function PublicAuthNav() {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

    useEffect(() => {
        const supabase = createClient();

        void supabase.auth.getSession().then(({ data }) => {
            setIsAuthenticated(Boolean(data.session));
        });

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setIsAuthenticated(Boolean(session));
        });

        return () => subscription.unsubscribe();
    }, []);

    if (isAuthenticated === null) {
        return <Skeleton className="h-8 w-20 rounded-md" />;
    }

    if (isAuthenticated) {
        return (
            <div className="flex items-center gap-3">
                <Link
                    href="/dashboard"
                    className="rounded-md border border-orange-500/40 bg-orange-500/10 px-3 py-1.5 text-orange-300 hover:bg-orange-500/20 transition-colors"
                >
                    Dashboard
                </Link>
                <LogoutButton />
            </div>
        );
    }

    return (
        <Link
            href="/login"
            className="rounded-md border border-orange-500/40 bg-orange-500/10 px-3.5 py-1.5 text-orange-400 hover:bg-orange-500/20 hover:text-orange-300 transition-colors"
        >
            Login
        </Link>
    );
}
