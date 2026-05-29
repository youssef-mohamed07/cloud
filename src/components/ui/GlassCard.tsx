import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  strong?: boolean;
  glow?: "blue" | "cyan" | "purple" | "none";
  bordered?: boolean;
}

const glowMap: Record<string, string> = {
  blue: "hover:shadow-[0_0_45px_-10px_rgba(59,130,246,0.6)]",
  cyan: "hover:shadow-[0_0_45px_-10px_rgba(34,211,238,0.55)]",
  purple: "hover:shadow-[0_0_45px_-10px_rgba(168,85,247,0.55)]",
  none: "",
};

export function GlassCard({
  strong,
  glow = "none",
  bordered = true,
  className,
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        strong ? "glass-strong" : "glass",
        bordered && "gradient-border",
        "rounded-2xl transition-all duration-300",
        glowMap[glow],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
