import type { ComparisonTable } from "@/lib/types";
import { GlassCard } from "@/components/ui/GlassCard";

export function ComparisonTableView({ table }: { table: ComparisonTable }) {
  return (
    <GlassCard className="overflow-hidden">
      <div className="border-b border-white/10 px-5 py-3">
        <h4 className="text-sm font-semibold text-white">{table.title}</h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-white/5">
              {table.columns.map((col, i) => (
                <th
                  key={col}
                  className={`px-4 py-3 text-left font-semibold ${
                    i === 0 ? "text-slate-400" : "gradient-text"
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr
                key={r}
                className="border-t border-white/5 transition-colors hover:bg-white/[0.03]"
              >
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={`px-4 py-3 align-top ${
                      c === 0
                        ? "font-medium text-slate-300"
                        : "text-slate-400"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
