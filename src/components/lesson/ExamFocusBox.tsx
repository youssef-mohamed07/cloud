"use client";

import { motion } from "framer-motion";
import type { ExamFocus } from "@/lib/types";

function List({
  title,
  items,
  color,
  icon,
}: {
  title: string;
  items: string[];
  color: string;
  icon: string;
}) {
  if (items.length === 0) return null;
  return (
    <div>
      <h5 className={`mb-2 flex items-center gap-2 text-sm font-semibold ${color}`}>
        <span>{icon}</span>
        {title}
      </h5>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-300">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/70" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ExamFocusBox({ focus }: { focus: ExamFocus }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-rose-500/10 p-6 shadow-[0_0_40px_-12px_rgba(251,191,36,0.4)]"
    >
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber-500/20 blur-3xl" />
      <div className="relative">
        <div className="mb-4 flex items-center gap-2">
          <span className="text-xl">🔥</span>
          <h4 className="text-lg font-semibold text-amber-200">Remember for Exam</h4>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <List title="MCQ Hints" items={focus.mcqHints} color="text-amber-300" icon="🎯" />
          <List title="Key Definitions" items={focus.definitions} color="text-cyan-300" icon="📖" />
          <List title="Common Mistakes" items={focus.mistakes} color="text-rose-300" icon="⚠️" />
        </div>
      </div>
    </motion.div>
  );
}
