import { Skeleton } from "@/components/ui/Skeleton";

export default function WeekLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <Skeleton className="hidden h-[480px] w-full rounded-2xl lg:block" />
        <div>
          <Skeleton className="mb-3 h-5 w-40" />
          <Skeleton className="mb-4 h-12 w-2/3" />
          <Skeleton className="mb-8 h-5 w-1/2" />
          <Skeleton className="mb-4 h-8 w-48" />
          <div className="grid gap-4 md:grid-cols-3">
            <Skeleton className="h-40 w-full rounded-2xl" />
            <Skeleton className="h-40 w-full rounded-2xl" />
            <Skeleton className="h-40 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
