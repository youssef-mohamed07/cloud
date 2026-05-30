"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { mcqsForWeek } from "@/lib/mcq";
import { weeks } from "@/lib/content";
import type { MCQ } from "@/lib/types";
import { WeekFilter } from "./WeekFilter";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { BookIcon, CheckIcon, SparkIcon, ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

function weekTitle(weekNumber: number): string {
  return weeks.find((w) => w.number === weekNumber)?.title ?? `Week ${weekNumber}`;
}

function weekSlug(weekNumber: number): string | undefined {
  return weeks.find((w) => w.number === weekNumber)?.slug;
}

function QuestionCard({ q }: { q: MCQ }) {
  return (
    <GlassCard strong className="p-6 sm:p-8">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-slate-400">
          Week {q.week}
        </span>
        <span className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-slate-500">{q.id}</span>
        <span className="text-xs text-slate-500">{weekTitle(q.week)}</span>
      </div>

      <h2 className="text-xl font-semibold leading-snug text-white">{q.question}</h2>

      <div className="mt-6 flex flex-col gap-3">
        {q.choices.map((choice, i) => {
          const isCorrect = i === q.answerIndex;
          return (
            <div
              key={i}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-sm",
                isCorrect
                  ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-100"
                  : "border-white/5 bg-white/[0.02] text-slate-500"
              )}
            >
              <span
                className={cn(
                  "grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-semibold",
                  isCorrect
                    ? "border-emerald-400 bg-emerald-400 text-black"
                    : "border-white/15 text-slate-500"
                )}
              >
                {isCorrect ? (
                  <CheckIcon className="h-3.5 w-3.5" strokeWidth={3} />
                ) : (
                  String.fromCharCode(65 + i)
                )}
              </span>
              {choice}
            </div>
          );
        })}
      </div>

      <div className="mt-5 rounded-xl border border-cyan-400/20 bg-cyan-500/5 p-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
          Explanation
        </span>
        <p className="mt-1 text-sm leading-relaxed text-slate-300">{q.explanation}</p>
      </div>
    </GlassCard>
  );
}

export function ExplanationsClient() {
  const [week, setWeek] = useState<number | "all">("all");
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const questions = useMemo(() => mcqsForWeek(week), [week]);
  const total = questions.length;
  const q = questions[current];

  const onSelectWeek = (w: number | "all") => {
    setWeek(w);
    setCurrent(0);
    setDirection(1);
  };

  const go = useCallback(
    (next: number) => {
      if (next < 0 || next >= total) return;
      setDirection(next > current ? 1 : -1);
      setCurrent(next);
    },
    [current, total]
  );

  const prev = useCallback(() => go(current - 1), [current, go]);
  const next = useCallback(() => go(current + 1), [current, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  const slideVariants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 48 : -48 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -48 : 48 }),
  };

  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-28">
      <div className="mb-8">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-400/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-purple-300">
          <BookIcon className="h-3.5 w-3.5" /> Answer Key
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          All <span className="gradient-text">explanations</span>
        </h1>
        <p className="mt-3 text-slate-400">
          Swipe through every question with the correct answer and explanation.
        </p>
        <Link
          href="/practice"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200"
        >
          <SparkIcon className="h-4 w-4" />
          Take the practice quiz
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      <div className="mb-6">
        <WeekFilter value={week} onChange={onSelectWeek} />
      </div>

      {total === 0 ? (
        <GlassCard className="p-8 text-center text-slate-400">
          No questions for this selection yet.
        </GlassCard>
      ) : (
        <>
          <div className="mb-5 flex items-center justify-between text-sm text-slate-400">
            <span>
              Question {current + 1} of {total}
            </span>
            {weekSlug(q.week) && (
              <Link
                href={`/week/${weekSlug(q.week)}`}
                className="text-cyan-300 hover:text-cyan-200"
              >
                Week lesson →
              </Link>
            )}
          </div>

          <ProgressBar
            value={((current + 1) / total) * 100}
            accent="purple"
            className="mb-6"
          />

          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={q.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: "easeOut" }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) next();
                  else if (info.offset.x > 80) prev();
                }}
              >
                <QuestionCard q={q} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={prev}
              disabled={current === 0}
              aria-label="Previous question"
            >
              <ArrowRightIcon className="h-4 w-4 rotate-180" />
              Previous
            </Button>

            <span className="hidden text-xs text-slate-500 sm:inline">
              ← → or swipe
            </span>

            <Button
              size="sm"
              onClick={next}
              disabled={current + 1 >= total}
              aria-label="Next question"
            >
              Next
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
