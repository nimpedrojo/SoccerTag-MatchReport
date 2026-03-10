import { EventCountsSummary } from "../../domain/types";

export function StatsOverviewGrid({ counts }: { counts: EventCountsSummary }) {
  const top = Object.entries(counts.byEventType).slice(0, 6);
  return (
    <div className="card">
      <h3 className="font-semibold mb-2">Estadísticas rápidas</h3>
      <div className="grid md:grid-cols-2 gap-2 text-sm">
        {top.map(([k, v]) => (
          <div key={k} className="flex justify-between border border-white/5 rounded px-2 py-1">
            <span>{k}</span>
            <span className="text-muted-foreground">{v.total}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
