import type { Metadata } from "next";
import Link from "next/link";
import { weeks } from "@/lib/content";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { ComparisonTableView } from "@/components/lesson/ComparisonTableView";
import { FlameIcon, ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Exam Night Mode — IT436 Cloud Master",
  description: "Only the essentials: must-memorize definitions, comparison tables, and key points.",
};

export default function ExamNightPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-28">
      <Reveal>
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-amber-300">
          <FlameIcon className="h-3.5 w-3.5" /> Exam Night Mode
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          The night before the <span className="gradient-text">exam</span>
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-slate-400">
          No fluff — just the definitions, comparison tables, and must-memorize points you need to
          review fast.
        </p>
      </Reveal>

      <div className="mt-12 flex flex-col gap-14">
        {weeks.map((week) => {
          const definitions = week.topics.flatMap((t) => t.examFocus?.definitions ?? []);
          const mistakes = week.topics.flatMap((t) => t.examFocus?.mistakes ?? []);
          const hints = week.topics.flatMap((t) => t.examFocus?.mcqHints ?? []);
          const tables = week.topics.flatMap((t) => t.comparisons ?? []);

          return (
            <section key={week.slug} id={week.slug} className="scroll-mt-28">
              <Reveal>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <SectionHeading
                    eyebrow={`Week ${week.number}`}
                    title={week.title}
                  />
                  <Link
                    href={`/week/${week.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200"
                  >
                    Full lesson
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>

              <div className="grid gap-4 lg:grid-cols-2">
                <Reveal>
                  <GlassCard className="h-full p-5">
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-cyan-300">
                      📖 Must-Know Definitions
                    </h3>
                    <ul className="space-y-2">
                      {definitions.map((d, i) => (
                        <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-300">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </Reveal>

                <Reveal delay={0.08}>
                  <GlassCard className="h-full p-5">
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-amber-300">
                      🎯 Key MCQ Points
                    </h3>
                    <ul className="space-y-2">
                      {hints.map((h, i) => (
                        <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-300">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/70" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </Reveal>
              </div>

              {mistakes.length > 0 && (
                <Reveal delay={0.12}>
                  <div className="mt-4 rounded-2xl border border-rose-400/25 bg-rose-500/5 p-5">
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-rose-300">
                      ⚠️ Common Mistakes to Avoid
                    </h3>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {mistakes.map((m, i) => (
                        <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-300">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400/70" />
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}

              {tables.length > 0 && (
                <div className="mt-4 grid gap-4">
                  {tables.map((table, i) => (
                    <Reveal key={table.title} delay={i * 0.05}>
                      <ComparisonTableView table={table} />
                    </Reveal>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
