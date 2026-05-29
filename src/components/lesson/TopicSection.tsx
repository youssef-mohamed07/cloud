"use client";

import { motion } from "framer-motion";
import type { Topic } from "@/lib/types";
import { ConceptSection } from "./ConceptSection";
import { TermCard } from "./TermCard";
import { ComparisonTableView } from "./ComparisonTableView";
import { ExamFocusBox } from "./ExamFocusBox";
import { Diagram } from "@/components/diagrams/Diagram";
import { CheckIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 mt-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-slate-500">
      <span className="h-px w-6 bg-gradient-to-r from-cyan-400 to-transparent" />
      {children}
    </h3>
  );
}

export function TopicSection({
  topic,
  completed,
  onToggle,
}: {
  topic: Topic;
  completed: boolean;
  onToggle: () => void;
}) {
  return (
    <section id={topic.id} className="scroll-mt-28">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {topic.title}
        </h2>
        <button
          onClick={onToggle}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
            completed
              ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
              : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
          )}
        >
          <span
            className={cn(
              "grid h-5 w-5 place-items-center rounded-full border transition-colors",
              completed ? "border-emerald-400 bg-emerald-400 text-black" : "border-white/30"
            )}
          >
            {completed && <CheckIcon className="h-3 w-3" strokeWidth={3} />}
          </span>
          {completed ? "Completed" : "Mark complete"}
        </button>
      </div>

      {topic.points && topic.points.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {topic.points.map((p) => (
            <span
              key={p}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
            >
              {p}
            </span>
          ))}
        </div>
      )}

      {topic.concept && (
        <>
          <SubHeading>Concept</SubHeading>
          <ConceptSection concept={topic.concept} />
        </>
      )}

      {topic.diagram && (
        <>
          <SubHeading>Visual Diagram</SubHeading>
          <Diagram diagramKey={topic.diagram} />
        </>
      )}

      {topic.terms && topic.terms.length > 0 && (
        <>
          <SubHeading>Important Terms</SubHeading>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topic.terms.map((t, i) => (
              <TermCard key={t.term} term={t} index={i} />
            ))}
          </div>
        </>
      )}

      {topic.comparisons && topic.comparisons.length > 0 && (
        <>
          <SubHeading>Comparison Tables</SubHeading>
          <div className="grid gap-4">
            {topic.comparisons.map((c) => (
              <ComparisonTableView key={c.title} table={c} />
            ))}
          </div>
        </>
      )}

      {topic.examFocus && (
        <>
          <SubHeading>Exam Focus</SubHeading>
          <ExamFocusBox focus={topic.examFocus} />
        </>
      )}

      <motion.div
        className="mt-12 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      />
    </section>
  );
}
