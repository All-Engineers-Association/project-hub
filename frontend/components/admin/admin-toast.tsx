'use client';

import { useCallback, useEffect, useState } from 'react';

export function useAdminToast() {
    const [message, setMessage] = useState<string | null>(null);

    const showToast = useCallback((msg: string) => {
        setMessage(msg);
    }, []);

    const dismissToast = useCallback(() => {
        setMessage(null);
    }, []);

    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(() => setMessage(null), 3000);
        return () => clearTimeout(timer);
    }, [message]);

    return { message, showToast, dismissToast };
}

export function AdminToast({ message, onDismiss }: { message: string | null; onDismiss: () => void }) {
    if (!message) return null;

    return (
        <div
            role="status"
            aria-live="polite"
            className="fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-lg border border-orange-500/40 bg-neutral-900 px-4 py-2.5 text-sm text-neutral-100 shadow-lg shadow-black/50"
        >
            <span className="h-2 w-2 rounded-full bg-orange-400" aria-hidden="true" />
            <span>{message}</span>
            <button
                type="button"
                onClick={onDismiss}
                aria-label="Dismiss notification"
                className="ml-1 text-xs text-neutral-400 hover:text-white cursor-pointer"
            >
                &times;
            </button>
        </div>
    );
}
