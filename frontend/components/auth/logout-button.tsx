'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { EmberSpinner } from '@/components/ui/skeleton';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';

export function LogoutButton({ className }: { className?: string }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    async function handleLogout() {
        setLoading(true);
        try {
            const supabase = createClient();
            await supabase.auth.signOut();
            router.push('/login');
            router.refresh();
        } finally {
            setLoading(false);
        }
    }

    return (
        <button
            type="button"
            onClick={handleLogout}
            disabled={loading}
            className={cn(
                'inline-flex items-center gap-2 rounded-md border border-neutral-700 bg-neutral-800/80 px-3 py-1.5 text-neutral-300 hover:border-neutral-600 hover:text-white transition-colors cursor-pointer disabled:opacity-60',
                className,
            )}
        >
            {loading && <EmberSpinner className="h-3 w-3" />}
            <span>{loading ? 'Signing out…' : 'Log out'}</span>
        </button>
    );
}
