"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { mcqsForWeek } from "@/lib/mcq";
import type { MCQ } from "@/lib/types";
import { WeekFilter } from "./WeekFilter";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { CheckIcon, CloseIcon, SparkIcon, ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function PracticeClient() {
  const [week, setWeek] = useState<number | "all">("all");
  const [questions, setQuestions] = useState<MCQ[]>(() => shuffle(mcqsForWeek("all")));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = questions.length;
  const q = questions[current];

  const restart = useMemo(
    () => (w: number | "all") => {
      setQuestions(shuffle(mcqsForWeek(w)));
      setCurrent(0);
      setSelected(null);
      setScore(0);
      setFinished(false);
    },
    []
  );

  const onSelectWeek = (w: number | "all") => {
    setWeek(w);
    restart(w);
  };

  const choose = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.answerIndex) setScore((s) => s + 1);
  };

  const next = () => {
    if (current + 1 >= total) {
      setFinished(true);
      return;
    }
    setCurrent((c) => c + 1);
    setSelected(null);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-28">
      <div className="mb-8">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-cyan-300">
          <SparkIcon className="h-3.5 w-3.5" /> MCQ Practice
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Test your <span className="gradient-text">knowledge</span>
        </h1>
        <p className="mt-3 text-slate-400">
          Exam-style questions with instant feedback and explanations.{" "}
          <Link href="/explanations" className="text-cyan-300 hover:text-cyan-200">
            View all explanations →
          </Link>
        </p>
      </div>

      <div className="mb-6">
        <WeekFilter value={week} onChange={onSelectWeek} />
      </div>

      {total === 0 ? (
        <GlassCard className="p-8 text-center text-slate-400">
          No questions for this selection yet.
        </GlassCard>
      ) : finished ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <GlassCard strong className="p-10 text-center">
            <div className="mb-2 text-6xl">{score / total >= 0.7 ? "🎉" : "📚"}</div>
            <h2 className="text-2xl font-semibold text-white">Quiz complete!</h2>
            <p className="mt-2 text-slate-400">
              You scored{" "}
              <span className="font-semibold text-cyan-300">
                {score} / {total}
              </span>{" "}
              ({Math.round((score / total) * 100)}%)
            </p>
            <div className="mx-auto mt-6 max-w-xs">
              <ProgressBar value={(score / total) * 100} accent="cyan" />
            </div>
            <div className="mt-8 flex justify-center gap-3">
              <Button onClick={() => restart(week)}>
                Try again
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </div>
          </GlassCard>
        </motion.div>
      ) : (
        <>
          <div className="mb-5 flex items-center justify-between text-sm text-slate-400">
            <span>
              Question {current + 1} of {total}
            </span>
            <span>
              Score: <span className="font-semibold text-cyan-300">{score}</span>
            </span>
          </div>
          <ProgressBar value={(current / total) * 100} accent="cyan" className="mb-6" />

          <AnimatePresence mode="wait">
            <motion.div
              key={q.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard strong className="p-6 sm:p-8">
                <span className="mb-2 inline-block rounded-md bg-white/5 px-2 py-0.5 text-xs text-slate-400">
                  Week {q.week}
                </span>
                <h2 className="text-xl font-semibold leading-snug text-white">{q.question}</h2>

                <div className="mt-6 flex flex-col gap-3">
                  {q.choices.map((choice, i) => {
                    const isCorrect = i === q.answerIndex;
                    const isSelected = i === selected;
                    const reveal = selected !== null;
                    return (
                      <motion.button
                        key={i}
                        onClick={() => choose(i)}
                        whileTap={{ scale: reveal ? 1 : 0.98 }}
                        animate={
                          reveal && isCorrect
                            ? { scale: [1, 1.03, 1] }
                            : reveal && isSelected && !isCorrect
                              ? { x: [0, -6, 6, -4, 4, 0] }
                              : {}
                        }
                        className={cn(
                          "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors",
                          !reveal && "border-white/10 bg-white/5 hover:border-cyan-400/40 hover:bg-white/10",
                          reveal && isCorrect && "border-emerald-400/50 bg-emerald-500/15 text-emerald-100",
                          reveal && isSelected && !isCorrect && "border-rose-400/50 bg-rose-500/15 text-rose-100",
                          reveal && !isCorrect && !isSelected && "border-white/5 bg-white/[0.02] text-slate-500"
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-semibold",
                            reveal && isCorrect && "border-emerald-400 bg-emerald-400 text-black",
                            reveal && isSelected && !isCorrect && "border-rose-400 bg-rose-400 text-black",
                            (!reveal || (!isCorrect && !isSelected)) && "border-white/20 text-slate-400"
                          )}
                        >
                          {reveal && isCorrect ? (
                            <CheckIcon className="h-3.5 w-3.5" strokeWidth={3} />
                          ) : reveal && isSelected && !isCorrect ? (
                            <CloseIcon className="h-3.5 w-3.5" strokeWidth={3} />
                          ) : (
                            String.fromCharCode(65 + i)
                          )}
                        </span>
                        {choice}
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {selected !== null && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 rounded-xl border border-cyan-400/20 bg-cyan-500/5 p-4">
                        <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                          Explanation
                        </span>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">
                          {q.explanation}
                        </p>
                      </div>
                      <div className="mt-5 flex justify-end">
                        <Button onClick={next}>
                          {current + 1 >= total ? "See results" : "Next question"}
                          <ArrowRightIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
