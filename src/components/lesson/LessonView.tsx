"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Week } from "@/lib/types";
import { weeks } from "@/lib/content";
import { useProgress } from "@/lib/progress";
import { LessonSidebar } from "./LessonSidebar";
import { TopicSection } from "./TopicSection";
import { DifficultyBadge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, BookIcon } from "@/components/icons";

export function LessonView({ week }: { week: Week }) {
  const { isComplete, toggleTopic, hydrated } = useProgress();

  const index = weeks.findIndex((w) => w.slug === week.slug);
  const prev = index > 0 ? weeks[index - 1] : null;
  const next = index < weeks.length - 1 ? weeks[index + 1] : null;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <LessonSidebar week={week} />

        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <div className="mb-3 flex items-center gap-2 text-sm text-slate-500">
              <Link href="/dashboard" className="hover:text-white">
                Dashboard
              </Link>
              <span>/</span>
              <span className="text-slate-300">Week {week.number}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                <BookIcon className="mr-1 inline h-3.5 w-3.5" />
                {week.topics.length} topics
              </span>
              <DifficultyBadge level={week.difficulty} />
            </div>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {week.title}
            </h1>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-400">
              {week.summary}
            </p>
          </motion.div>

          <div className="flex flex-col gap-4">
            {week.topics.map((topic) => (
              <TopicSection
                key={topic.id}
                topic={topic}
                completed={hydrated && isComplete(week.slug, topic.id)}
                onToggle={() => toggleTopic(week.slug, topic.id)}
              />
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-between">
            {prev ? (
              <ButtonLink href={`/week/${prev.slug}`} variant="secondary">
                ← Week {prev.number}: {prev.title}
              </ButtonLink>
            ) : (
              <span />
            )}
            {next ? (
              <ButtonLink href={`/week/${next.slug}`} variant="primary">
                Week {next.number}: {next.title}
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
            ) : (
              <ButtonLink href="/exam-night" variant="primary">
                Go to Exam Night Mode
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
