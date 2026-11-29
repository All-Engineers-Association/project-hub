'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface HoverStatItem {
    label: string;
    value: number | string;
    hint?: string;
}

export function HoverEffect({ items, className }: { items: HoverStatItem[]; className?: string }) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <div className={cn('grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4', className)}>
            {items.map((item, idx) => (
                <div
                    key={item.label}
                    className="relative block h-full w-full p-1"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                >
                    <AnimatePresence>
                        {hoveredIndex === idx && (
                            <motion.span
                                className="absolute inset-0 block h-full w-full rounded-xl bg-orange-500/10"
                                layoutId="hoverBackground"
                                initial={{ opacity: 0 }}
                                animate={{
                                    opacity: 1,
                                    transition: { duration: 0.15 },
                                }}
                                exit={{
                                    opacity: 0,
                                    transition: { duration: 0.15, delay: 0.1 },
                                }}
                            />
                        )}
                    </AnimatePresence>

                    <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/75 p-5 transition-colors hover:border-orange-500/40">
                        <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                            {item.label}
                        </span>
                        <span className="mt-3 text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                            {item.value}
                        </span>
                        {item.hint && <span className="mt-2 text-xs text-neutral-500">{item.hint}</span>}
                    </div>
                </div>
            ))}
        </div>
    );
}
