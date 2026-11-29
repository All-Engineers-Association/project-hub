import { cn } from '@/lib/utils';

export function Skeleton({ className }: { className?: string }) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                'relative overflow-hidden rounded-lg bg-neutral-900/90 border border-neutral-800/70',
                'before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.6s_infinite]',
                'before:bg-gradient-to-r before:from-transparent before:via-orange-500/10 before:to-transparent',
                className,
            )}
        />
    );
}

export function EmberSpinner({ className }: { className?: string }) {
    return (
        <svg
            className={cn('h-3.5 w-3.5 animate-spin text-orange-400', className)}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
            <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V1C5.925 1 1 5.925 1 12h3Z" />
        </svg>
    );
}

export function DirectoryGridSkeleton() {
    return (
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
            <Skeleton className="mb-8 h-16 w-full rounded-xl" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div
                        key={i}
                        className="flex h-52 flex-col justify-between rounded-xl border border-neutral-800/80 bg-neutral-900/50 p-5"
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <Skeleton className="h-4 w-16 rounded" />
                                <Skeleton className="h-5 w-20 rounded-full" />
                            </div>
                            <Skeleton className="h-6 w-2/3" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-4/5" />
                        </div>
                        <Skeleton className="h-4 w-28" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export function ProjectDashboardSkeleton() {
    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
            <Skeleton className="h-4 w-40" />
            <div className="rounded-2xl border border-neutral-800/90 bg-neutral-900/50 p-6 sm:p-8 space-y-4">
                <div className="flex gap-2">
                    <Skeleton className="h-5 w-16" />
                    <Skeleton className="h-5 w-20 rounded-full" />
                    <Skeleton className="h-5 w-28" />
                </div>
                <Skeleton className="h-9 w-72 max-w-full" />
                <Skeleton className="h-4 w-full max-w-2xl" />
                <Skeleton className="h-4 w-3/4 max-w-xl" />
            </div>
            <Skeleton className="h-11 w-80 max-w-full rounded-xl" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-32 rounded-xl" />
                ))}
            </div>
        </div>
    );
}

export function MemberDashboardSkeleton() {
    return (
        <div className="space-y-8">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-8 space-y-3">
                <div className="flex gap-2">
                    <Skeleton className="h-5 w-28" />
                    <Skeleton className="h-5 w-20" />
                </div>
                <Skeleton className="h-8 w-56" />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-32 rounded-xl" />
                ))}
            </div>
            <div className="space-y-2.5">
                {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-14 w-full rounded-xl" />
                ))}
            </div>
        </div>
    );
}

export function MemberProfileSkeleton() {
    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
            <Skeleton className="h-4 w-40" />
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-8 space-y-3">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-8 w-52" />
                <Skeleton className="h-4 w-44" />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Skeleton className="h-32 rounded-xl" />
                <Skeleton className="h-32 rounded-xl" />
            </div>
        </div>
    );
}
