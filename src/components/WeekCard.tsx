"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Week } from "@/lib/types";
import { useProgress } from "@/lib/progress";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { DifficultyBadge } from "@/components/ui/Badge";
import { ServerIcon, DatabaseIcon, NetworkIcon, ChipIcon, ArrowRightIcon, BookIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

const accentRing = {
  blue: "from-blue-500/20 to-blue-500/0 text-blue-300",
  cyan: "from-cyan-500/20 to-cyan-500/0 text-cyan-300",
  purple: "from-purple-500/20 to-purple-500/0 text-purple-300",
};

function WeekIcon({ week, className }: { week: Week; className?: string }) {
  const title = week.title.toLowerCase();
  if (title.includes("storage")) return <DatabaseIcon className={className} />;
  if (title.includes("network")) return <NetworkIcon className={className} />;
  if (title.includes("compute")) return <ChipIcon className={className} />;
  return <ServerIcon className={className} />;
}

export function WeekCard({ week, index }: { week: Week; index: number }) {
  const { weekProgress, hydrated } = useProgress();
  const progress = hydrated ? weekProgress(week.slug) : 0;
  const started = progress > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
    >
      <Link
        href={`/week/${week.slug}`}
        className="glass gradient-border group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_0_50px_-12px_rgba(56,189,248,0.55)]"
      >
        <div
          className={cn(
            "pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-60",
            accentRing[week.accent]
          )}
        />

        <div className="relative mb-5 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "grid h-12 w-12 place-items-center rounded-xl bg-white/5 border border-white/10",
                accentRing[week.accent].split(" ").pop()
              )}
            >
              <WeekIcon week={week} className="h-6 w-6" />
            </span>
            <div>
              <span className="text-xs font-medium uppercase tracking-widest text-slate-500">
                Week {week.number}
              </span>
              <h3 className="text-lg font-semibold leading-tight text-white">{week.title}</h3>
            </div>
          </div>
          <DifficultyBadge level={week.difficulty} />
        </div>

        <p className="relative mb-5 flex-1 text-sm leading-relaxed text-slate-400">
          {week.summary}
        </p>

        <div className="relative mb-4 flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <BookIcon className="h-3.5 w-3.5" />
            {week.topics.length} lessons
          </span>
          <span className="text-slate-600">·</span>
          <span>{progress}% complete</span>
        </div>

        <ProgressBar value={progress} accent={week.accent} className="relative mb-5" />

        <div
          className={cn(
            "relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all",
            "bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-[length:200%_100%] text-white group-hover:bg-[position:100%_0]"
          )}
        >
          {started ? "Continue" : "Start Learning"}
          <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </Link>
    </motion.div>
  );
}
