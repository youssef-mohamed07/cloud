"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Week } from "@/lib/types";
import { weeks } from "@/lib/content";
import { useProgress } from "@/lib/progress";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CheckIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

export function LessonSidebar({ week }: { week: Week }) {
  const { isComplete, weekProgress, hydrated } = useProgress();
  const [activeId, setActiveId] = useState<string>(week.topics[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    week.topics.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [week.topics]);

  const progress = hydrated ? weekProgress(week.slug) : 0;

  return (
    <aside className="lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)]">
      <div className="glass flex h-full flex-col gap-5 overflow-y-auto rounded-2xl p-5">
        <div>
          <span className="text-xs font-medium uppercase tracking-widest text-cyan-400">
            Week {week.number}
          </span>
          <h3 className="mt-1 text-lg font-semibold text-white">{week.title}</h3>
          <div className="mt-3">
            <ProgressBar value={progress} accent={week.accent} showLabel />
          </div>
        </div>

        <div>
          <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-slate-500">
            Topics
          </span>
          <nav className="flex flex-col gap-0.5">
            {week.topics.map((t) => {
              const done = hydrated && isComplete(week.slug, t.id);
              const active = activeId === t.id;
              return (
                <a
                  key={t.id}
                  href={`#${t.id}`}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                    active ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <span
                    className={cn(
                      "grid h-4 w-4 shrink-0 place-items-center rounded-full border text-[8px] transition-colors",
                      done
                        ? "border-emerald-400 bg-emerald-400 text-black"
                        : active
                          ? "border-cyan-400"
                          : "border-white/20"
                    )}
                  >
                    {done && <CheckIcon className="h-2.5 w-2.5" strokeWidth={3} />}
                  </span>
                  <span className="truncate">{t.title}</span>
                </a>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 pt-4">
          <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-slate-500">
            All Weeks
          </span>
          <div className="flex flex-col gap-0.5">
            {weeks.map((w) => (
              <Link
                key={w.slug}
                href={`/week/${w.slug}`}
                className={cn(
                  "flex items-center justify-between rounded-lg px-3 py-1.5 text-sm transition-colors",
                  w.slug === week.slug
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <span className="truncate">
                  <span className="text-slate-500">W{w.number}</span> {w.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
