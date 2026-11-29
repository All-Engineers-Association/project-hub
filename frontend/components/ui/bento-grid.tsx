import React from 'react';
import { cn } from '@/lib/utils';

export function BentoGrid({ className, children }: { className?: string; children?: React.ReactNode }) {
    return <div className={cn('grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3', className)}>{children}</div>;
}

export function BentoGridItem({
    className,
    title,
    description,
    header,
    footer,
}: {
    className?: string;
    title?: string | React.ReactNode;
    description?: string | React.ReactNode;
    header?: React.ReactNode;
    footer?: React.ReactNode;
}) {
    return (
        <div
            className={cn(
                'group/bento flex h-full flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/60 p-5 transition duration-200 hover:border-orange-500/40 hover:bg-neutral-900 hover:shadow-lg hover:shadow-orange-950/20',
                className,
            )}
        >
            <div>
                {header && <div className="mb-3">{header}</div>}
                <div className="transition duration-200 group-hover/bento:translate-x-0.5">
                    <div className="text-lg font-semibold tracking-tight text-neutral-100 group-hover/bento:text-orange-300 transition-colors">
                        {title}
                    </div>
                    {description && (
                        <div className="mt-2 text-sm leading-relaxed text-neutral-400 line-clamp-3">{description}</div>
                    )}
                </div>
            </div>

            {footer && <div className="mt-4 pt-3 border-t border-neutral-800/80">{footer}</div>}
        </div>
    );
}
