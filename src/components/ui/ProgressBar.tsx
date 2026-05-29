"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

const accentGradients = {
  blue: "from-blue-500 to-cyan-400",
  cyan: "from-cyan-400 to-teal-300",
  purple: "from-purple-500 to-fuchsia-400",
};

export function ProgressBar({
  value,
  accent = "blue",
  className,
  showLabel = false,
}: {
  value: number;
  accent?: keyof typeof accentGradients;
  className?: string;
  showLabel?: boolean;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="mb-1.5 flex justify-between text-xs text-slate-400">
          <span>Progress</span>
          <span className="font-medium text-slate-200">{clamped}%</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className={cn("h-full rounded-full bg-gradient-to-r", accentGradients[accent])}
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
