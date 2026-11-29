'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface TabItem {
    title: string;
    value: string;
    content: React.ReactNode;
}

export function Tabs({
    tabs,
    containerClassName,
    activeTabClassName,
    tabClassName,
    contentClassName,
}: {
    tabs: TabItem[];
    containerClassName?: string;
    activeTabClassName?: string;
    tabClassName?: string;
    contentClassName?: string;
}) {
    const [activeValue, setActiveValue] = useState(tabs[0]?.value ?? '');
    const activeTab = tabs.find((tab) => tab.value === activeValue) ?? tabs[0];

    return (
        <div className="w-full">
            <div
                role="tablist"
                aria-label="Project sections"
                className={cn(
                    'flex w-full items-center gap-1.5 overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-900/60 p-1.5 sm:w-fit',
                    containerClassName,
                )}
            >
                {tabs.map((tab) => {
                    const isActive = tab.value === activeTab?.value;
                    return (
                        <button
                            key={tab.value}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveValue(tab.value)}
                            className={cn(
                                'relative whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer',
                                isActive ? 'text-white' : 'text-neutral-400 hover:text-neutral-200',
                                tabClassName,
                            )}
                        >
                            {isActive && (
                                <motion.span
                                    layoutId="project-dashboard-active-tab"
                                    transition={{ type: 'spring', bounce: 0.25, duration: 0.45 }}
                                    className={cn(
                                        'absolute inset-0 rounded-lg border border-orange-500/40 bg-orange-500/15',
                                        activeTabClassName,
                                    )}
                                />
                            )}
                            <span className="relative z-10">{tab.title}</span>
                        </button>
                    );
                })}
            </div>

            <div role="tabpanel" className={cn('mt-6', contentClassName)}>
                {activeTab?.content}
            </div>
        </div>
    );
}
