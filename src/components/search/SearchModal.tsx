"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { searchAll, type SearchResult } from "@/lib/search";
import { SearchIcon, ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

const typeStyles: Record<SearchResult["type"], string> = {
  Week: "text-blue-300 bg-blue-500/10",
  Topic: "text-cyan-300 bg-cyan-500/10",
  Term: "text-purple-300 bg-purple-500/10",
};

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [prevOpen, setPrevOpen] = useState(open);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => searchAll(query), [query]);

  // Reset state when the modal transitions to open (render-time, not an effect).
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setQuery("");
      setActive(0);
    }
  }

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  const onQueryChange = (value: string) => {
    setQuery(value);
    setActive(0);
  };

  const go = (r: SearchResult) => {
    router.push(r.href);
    onClose();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      go(results[active]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            className="glass-strong relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 shadow-2xl"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5">
              <SearchIcon className="h-5 w-5 shrink-0 text-cyan-300" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search topics, terms, concepts…"
                className="h-14 w-full bg-transparent text-base text-white placeholder:text-slate-500 focus:outline-none"
              />
              <kbd className="hidden shrink-0 rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-slate-400 sm:block">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {query && results.length === 0 && (
                <p className="px-4 py-10 text-center text-sm text-slate-500">
                  No results for “{query}”.
                </p>
              )}
              {!query && (
                <p className="px-4 py-10 text-center text-sm text-slate-500">
                  Type to search across all 8 weeks of content.
                </p>
              )}
              {results.map((r, i) => (
                <button
                  key={`${r.href}-${r.title}-${i}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors",
                    i === active ? "bg-white/10" : "hover:bg-white/5"
                  )}
                >
                  <span
                    className={cn(
                      "shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                      typeStyles[r.type]
                    )}
                  >
                    {r.type}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-white">
                      {r.title}
                    </span>
                    <span className="block truncate text-xs text-slate-400">
                      {r.subtitle}
                    </span>
                  </span>
                  <ArrowRightIcon
                    className={cn(
                      "h-4 w-4 shrink-0 text-slate-500 transition-opacity",
                      i === active ? "opacity-100" : "opacity-0"
                    )}
                  />
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
