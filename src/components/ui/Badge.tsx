import { cn } from "@/lib/cn";
import type { Difficulty } from "@/lib/types";

const difficultyStyles: Record<Difficulty, string> = {
  Beginner: "text-emerald-300 bg-emerald-500/10 border-emerald-400/30",
  Intermediate: "text-amber-300 bg-amber-500/10 border-amber-400/30",
  Advanced: "text-rose-300 bg-rose-500/10 border-rose-400/30",
};

export function DifficultyBadge({ level }: { level: Difficulty }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        difficultyStyles[level]
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {level}
    </span>
  );
}

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300",
        className
      )}
    >
      {children}
    </span>
  );
}
