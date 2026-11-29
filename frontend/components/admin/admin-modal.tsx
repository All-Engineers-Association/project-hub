'use client';

import React, { useEffect } from 'react';

export function AdminModal({
    open,
    title,
    onClose,
    children,
}: {
    open: boolean;
    title: string;
    onClose: () => void;
    children: React.ReactNode;
}) {
    useEffect(() => {
        if (!open) return;
        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape') onClose();
        }
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-modal-title"
        >
            <div className="w-full max-w-md rounded-xl border border-neutral-800 bg-neutral-950 p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                    <h2 id="admin-modal-title" className="text-base font-semibold text-white">
                        {title}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="rounded p-1 text-neutral-400 hover:bg-neutral-900 hover:text-white cursor-pointer"
                    >
                        &times;
                    </button>
                </div>

                <div className="mt-4">{children}</div>
            </div>
        </div>
    );
}
