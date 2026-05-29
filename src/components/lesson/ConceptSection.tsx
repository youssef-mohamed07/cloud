import type { Concept } from "@/lib/types";
import { GlassCard } from "@/components/ui/GlassCard";

export function ConceptSection({ concept }: { concept: Concept }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <GlassCard className="p-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-cyan-500/15 text-xs font-bold text-cyan-300">
            EN
          </span>
          <h4 className="text-sm font-semibold text-white">Technical Definition</h4>
        </div>
        <p className="text-sm leading-relaxed text-slate-300">{concept.english}</p>
      </GlassCard>

      <GlassCard className="p-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-purple-500/15 text-xs font-bold text-purple-300">
            ع
          </span>
          <h4 className="text-sm font-semibold text-white">شرح مبسّط</h4>
        </div>
        <p className="rtl text-sm leading-loose text-slate-300">{concept.arabic}</p>
      </GlassCard>

      <GlassCard className="p-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-blue-500/15 text-sm text-blue-300">
            💡
          </span>
          <h4 className="text-sm font-semibold text-white">Real-World Analogy</h4>
        </div>
        <p className="text-sm leading-relaxed text-slate-300">{concept.analogy}</p>
      </GlassCard>
    </div>
  );
}
