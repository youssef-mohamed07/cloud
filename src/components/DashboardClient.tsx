"use client";

import { motion } from "framer-motion";
import { weeks, totalTopics } from "@/lib/content";
import { useProgress } from "@/lib/progress";
import { WeekCard } from "./WeekCard";
import { GlassCard } from "./ui/GlassCard";
import { ProgressBar } from "./ui/ProgressBar";
import { SparkIcon, CardsIcon, FlameIcon, GridIcon } from "./icons";
import Link from "next/link";

const quickLinks = [
  { href: "/practice", label: "MCQ Practice", desc: "Test yourself", Icon: SparkIcon, color: "text-cyan-300" },
  { href: "/flashcards", label: "Flashcards", desc: "Quick recall", Icon: CardsIcon, color: "text-purple-300" },
  { href: "/exam-night", label: "Exam Night", desc: "Must-memorize", Icon: FlameIcon, color: "text-amber-300" },
];

export function DashboardClient() {
  const { overallProgress, hydrated, resetAll } = useProgress();
  const overall = hydrated ? overallProgress() : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-cyan-300">
          <GridIcon className="h-3.5 w-3.5" /> Dashboard
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Your <span className="gradient-text">Revision</span> Journey
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-slate-400">
          {weeks.length} weeks · {totalTopics} topics of IT436 Cloud Computing, organized for fast,
          focused revision.
        </p>
      </motion.div>

      <div className="mb-10 grid gap-4 lg:grid-cols-[2fr_1fr]">
        <GlassCard strong className="flex flex-col justify-center p-6">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <span className="text-sm text-slate-400">Overall progress</span>
              <p className="text-3xl font-semibold text-white">{overall}%</p>
            </div>
            <button
              onClick={resetAll}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400 transition-colors hover:text-white"
            >
              Reset progress
            </button>
          </div>
          <ProgressBar value={overall} accent="cyan" />
          <p className="mt-3 text-xs text-slate-500">
            Progress is saved automatically in your browser (localStorage).
          </p>
        </GlassCard>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {quickLinks.map(({ href, label, desc, Icon, color }) => (
            <Link
              key={href}
              href={href}
              className="glass flex items-center gap-3 rounded-2xl p-4 transition-all hover:bg-white/[0.06]"
            >
              <span className={`grid h-10 w-10 place-items-center rounded-xl bg-white/5 ${color}`}>
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-medium text-white">{label}</span>
                <span className="block text-xs text-slate-500">{desc}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {weeks.map((week, i) => (
          <WeekCard key={week.slug} week={week} index={i} />
        ))}
      </div>
    </div>
  );
}
