"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "./ui/Button";
import { GlassCard } from "./ui/GlassCard";
import { useContinueHref } from "@/lib/progress";
import { ArrowRightIcon, BookIcon, SparkIcon, FlameIcon, CalendarIcon } from "./icons";

const stats = [
  { value: "8", label: "Weeks", Icon: CalendarIcon, color: "text-blue-300" },
  { value: "100+", label: "Topics", Icon: BookIcon, color: "text-cyan-300" },
  { value: "MCQ", label: "Practice", Icon: SparkIcon, color: "text-purple-300" },
  { value: "Exam", label: "Notes", Icon: FlameIcon, color: "text-amber-300" },
];

export function Hero() {
  const continueHref = useContinueHref();

  return (
    <section className="relative mx-auto flex max-w-5xl flex-col items-center px-4 pb-20 pt-40 text-center sm:pt-48">
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
        </span>
        Interactive Cloud Computing Revision Platform
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-7xl"
      >
        Master <span className="gradient-text">IT436</span>
        <br />
        Cloud Computing
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-slate-400 sm:text-xl"
      >
        Interactive cloud revision platform with explanations, diagrams, examples, and exam
        preparation — built for fast, focused mastery.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mt-9 flex flex-col gap-3 sm:flex-row"
      >
        <ButtonLink href="/dashboard" size="lg">
          Start Learning
          <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
        <ButtonLink href={continueHref} size="lg" variant="secondary">
          Continue Revision
        </ButtonLink>
      </motion.div>

      <div className="mt-16 grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map(({ value, label, Icon, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 + i * 0.08 }}
          >
            <GlassCard glow="cyan" className="flex flex-col items-center gap-1 px-4 py-6">
              <Icon className={`mb-1 h-6 w-6 ${color}`} />
              <span className="text-3xl font-semibold text-white">{value}</span>
              <span className="text-sm text-slate-400">{label}</span>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
