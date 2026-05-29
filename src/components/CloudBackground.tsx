"use client";

import { motion } from "framer-motion";
import { ServerIcon, DatabaseIcon, CloudIcon, ChipIcon, NetworkIcon } from "./icons";

const floatingIcons = [
  { Icon: ServerIcon, top: "18%", left: "8%", size: 34, dur: 9, color: "text-cyan-300/30" },
  { Icon: DatabaseIcon, top: "62%", left: "12%", size: 30, dur: 11, color: "text-blue-300/30" },
  { Icon: CloudIcon, top: "26%", left: "82%", size: 40, dur: 8, color: "text-purple-300/30" },
  { Icon: ChipIcon, top: "72%", left: "78%", size: 32, dur: 12, color: "text-cyan-300/25" },
  { Icon: NetworkIcon, top: "44%", left: "90%", size: 28, dur: 10, color: "text-blue-300/25" },
  { Icon: ServerIcon, top: "85%", left: "45%", size: 26, dur: 13, color: "text-purple-300/20" },
];

export function CloudBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[#05070f]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(56,189,248,0.18),transparent),radial-gradient(ellipse_60%_50%_at_80%_60%,rgba(168,85,247,0.12),transparent),radial-gradient(ellipse_50%_40%_at_10%_80%,rgba(59,130,246,0.12),transparent)]" />

      {/* Aurora blobs */}
      <motion.div
        className="absolute -left-40 top-[-10%] h-[520px] w-[520px] rounded-full bg-blue-600/20 blur-[120px]"
        animate={{ x: [0, 60, -20, 0], y: [0, 40, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-10%] top-[30%] h-[480px] w-[480px] rounded-full bg-purple-600/20 blur-[120px]"
        animate={{ x: [0, -50, 30, 0], y: [0, 30, -40, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-15%] left-[35%] h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-[120px]"
        animate={{ x: [0, 40, -40, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)",
        }}
      />

      {/* Animated network SVG */}
      <svg className="absolute inset-0 h-full w-full opacity-40" preserveAspectRatio="none">
        <defs>
          <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        {[
          ["10%", "20%", "30%", "50%"],
          ["30%", "50%", "55%", "30%"],
          ["55%", "30%", "80%", "55%"],
          ["80%", "55%", "92%", "25%"],
          ["10%", "80%", "40%", "70%"],
          ["40%", "70%", "70%", "85%"],
        ].map(([x1, y1, x2, y2], i) => (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="url(#line-grad)"
            strokeWidth="1"
            strokeDasharray="4 8"
            style={{ animation: `dash ${18 + i * 3}s linear infinite` }}
          />
        ))}
      </svg>

      {/* Floating server icons */}
      {floatingIcons.map(({ Icon, top, left, size, dur, color }, i) => (
        <motion.div
          key={i}
          className={`absolute ${color}`}
          style={{ top, left }}
          animate={{ y: [0, -22, 0], rotate: [0, 4, -4, 0] }}
          transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
        >
          <Icon style={{ width: size, height: size }} />
        </motion.div>
      ))}
    </div>
  );
}
