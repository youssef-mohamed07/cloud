import { CardSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28">
      <Skeleton className="mb-3 h-5 w-28" />
      <Skeleton className="mb-3 h-12 w-2/3" />
      <Skeleton className="mb-10 h-5 w-1/2" />
      <Skeleton className="mb-10 h-32 w-full rounded-2xl" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
