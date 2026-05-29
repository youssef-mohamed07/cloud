"use client";

import { weeks } from "@/lib/content";
import { cn } from "@/lib/cn";

export function WeekFilter({
  value,
  onChange,
}: {
  value: number | "all";
  onChange: (v: number | "all") => void;
}) {
  const options: Array<{ key: number | "all"; label: string }> = [
    { key: "all", label: "All Weeks" },
    ...weeks.map((w) => ({ key: w.number, label: `W${w.number}` })),
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={String(opt.key)}
          onClick={() => onChange(opt.key)}
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm font-medium transition-all",
            value === opt.key
              ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-200"
              : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
