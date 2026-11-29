'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface TimelineEntry {
    id: string;
    icon: React.ReactNode;
    iconClassName?: string;
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    timestamp: string;
}

export function Timeline({ entries, className }: { entries: TimelineEntry[]; className?: string }) {
    return (
        <div className={cn('relative pl-6 sm:pl-8', className)}>
            {/* Vertical ember gradient line */}
            <div
                aria-hidden="true"
                className="absolute left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-orange-500/70 via-neutral-800 to-transparent sm:left-3.5"
            />

            <ul className="space-y-4">
                {entries.map((entry, idx) => (
                    <motion.li
                        key={entry.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, delay: Math.min(idx * 0.04, 0.3) }}
                        className="relative"
                    >
                        <span
                            className={cn(
                                'absolute -left-6 top-3.5 flex h-6 w-6 items-center justify-center rounded-full border bg-neutral-950 sm:-left-7',
                                entry.iconClassName ?? 'border-neutral-700 text-neutral-300',
                            )}
                        >
                            {entry.icon}
                        </span>

                        <div className="rounded-xl border border-neutral-800/90 bg-neutral-900/50 p-4 transition-colors hover:border-neutral-700">
                            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                                <div className="text-sm font-medium text-neutral-100">{entry.title}</div>
                                <span className="shrink-0 text-xs text-neutral-500">{entry.timestamp}</span>
                            </div>
                            {entry.subtitle && <div className="mt-1.5 text-xs text-neutral-400">{entry.subtitle}</div>}
                        </div>
                    </motion.li>
                ))}
            </ul>
        </div>
    );
}
