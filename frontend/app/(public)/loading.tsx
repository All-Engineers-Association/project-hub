import { DirectoryGridSkeleton, Skeleton } from '@/components/ui/skeleton';

export default function PublicLoading() {
    return (
        <div>
            <section className="flex flex-col items-center justify-center px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
                <Skeleton className="h-12 w-72 sm:h-14 sm:w-96" />
                <Skeleton className="mt-4 h-5 w-full max-w-lg" />
            </section>
            <DirectoryGridSkeleton />
        </div>
    );
}
