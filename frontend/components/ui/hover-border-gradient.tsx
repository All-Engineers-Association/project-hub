'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export function HoverBorderGradient({
    children,
    containerClassName,
    className,
    onClick,
    type = 'button',
    disabled = false,
}: {
    children: React.ReactNode;
    containerClassName?: string;
    className?: string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
}) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={cn(
                'group relative inline-flex rounded-lg p-[1px] bg-gradient-to-r from-orange-500/60 via-amber-500/40 to-orange-600/60 transition-all hover:from-orange-400 hover:via-amber-400 hover:to-orange-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
                containerClassName,
            )}
        >
            <span
                className={cn(
                    'inline-flex items-center justify-center gap-2 rounded-[7px] bg-neutral-950 px-3.5 py-2 text-xs font-semibold text-neutral-100 transition-colors group-hover:bg-neutral-900',
                    className,
                )}
            >
                {children}
            </span>
        </button>
    );
}
