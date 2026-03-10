"use client";
import { useState } from "react";
import { MatchPeriod } from "../../domain/types";

export function TimelineFilters({ onFilter }: { onFilter: (p?: MatchPeriod) => void }) {
  const [period, setPeriod] = useState<MatchPeriod | undefined>(undefined);
  return (
    <div className="flex gap-2 text-sm">
      <button className="border border-white/10 px-2 py-1 rounded" onClick={() => { setPeriod(undefined); onFilter(undefined); }}>
        Todo
      </button>
      <button className="border border-white/10 px-2 py-1 rounded" onClick={() => { setPeriod("1T"); onFilter("1T"); }}>
        1T
      </button>
      <button className="border border-white/10 px-2 py-1 rounded" onClick={() => { setPeriod("2T"); onFilter("2T"); }}>
        2T
      </button>
      <span className="text-muted-foreground ml-2">Periodo: {period ?? "Todos"}</span>
    </div>
  );
}
