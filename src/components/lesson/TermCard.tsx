"use client";

import { motion } from "framer-motion";
import type { Term } from "@/lib/types";

export function TermCard({ term, index = 0 }: { term: Term; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="glass gradient-border group relative flex flex-col rounded-2xl p-5 transition-shadow duration-300 hover:shadow-[0_0_35px_-10px_rgba(56,189,248,0.5)]"
    >
      <h4 className="text-base font-semibold text-white">{term.term}</h4>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{term.meaning}</p>
      <div className="mt-3 rounded-lg border border-cyan-400/20 bg-cyan-500/5 px-3 py-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-cyan-400">
          Example
        </span>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{term.example}</p>
      </div>
    </motion.div>
  );
}
