"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DataQualityCard } from "../../components/report/DataQualityCard";
import { MinutesPlayedTable } from "../../components/report/MinutesPlayedTable";
import { ScoreCard } from "../../components/report/ScoreCard";
import { ZoneHeatmap } from "../../components/pitch/ZoneHeatmap";
import { MatchAnalysisResult, PitchPoint } from "../../domain/types";
import { ZONE_COORDINATES } from "../../domain/constants/pitch-zones";

function buildHeatmap(points: PitchPoint[]) {
  const map = new Map<string, { zone: string; ownCount: number; opponentCount: number; unknownCount: number; count: number }>();
  Object.keys(ZONE_COORDINATES).forEach(z => map.set(z, { zone: z, ownCount: 0, opponentCount: 0, unknownCount: 0, count: 0 }));
  points.forEach(p => {
    const cell = map.get(p.zone || "");
    if (!cell) return;
    cell.count += 1;
    if (p.team === "own") cell.ownCount += 1;
    else if (p.team === "opponent") cell.opponentCount += 1;
    else cell.unknownCount += 1;
  });
  return Array.from(map.values()).filter(c => c.count > 0);
}

export default function ReportPage() {
  const [analysis, setAnalysis] = useState<MatchAnalysisResult | null>(null);
  const [eventFilter, setEventFilter] = useState<string | "all">("all");

  useEffect(() => {
    const stored = sessionStorage.getItem("analysis");
    if (stored) setAnalysis(JSON.parse(stored));
  }, []);

  if (!analysis) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-10">
        <div className="card">No hay análisis cargado. Vuelve a la carga.</div>
      </main>
    );
  }

  const filteredPoints = analysis.pitchPoints.filter(p => (eventFilter === "all" ? true : p.eventType === eventFilter));
  const filteredHeatmap = buildHeatmap(filteredPoints);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Informe del partido</h1>
        <Link href="/" className="text-sm text-accent underline-offset-4 hover:underline">
          ← Volver a inicio
        </Link>
      </div>

      <section className="grid md:grid-cols-2 gap-3">
        <ScoreCard analysis={analysis} />
        <MinutesPlayedTable analysis={analysis} />
      </section>

      <section className="card space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Heatmap por zonas</h2>
          <span className="text-xs text-muted-foreground">Ataque → (izquierda a derecha)</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <label className="text-muted-foreground">Filtrar por evento:</label>
          <select
            className="bg-card2 border border-white/10 rounded px-2 py-1"
            value={eventFilter}
            onChange={e => setEventFilter((e.target.value as any) || "all")}
          >
            <option value="all">Todos</option>
            <option value="Gol">Gol</option>
            <option value="Tiro a puerta">Tiro a puerta</option>
            <option value="Tiro fuera">Tiro fuera</option>
            <option value="Corner">Corner</option>
            <option value="Falta">Falta</option>
            <option value="Tarjeta amarilla">Tarjeta amarilla</option>
            <option value="Tarjeta roja">Tarjeta roja</option>
            <option value="Centro">Centro</option>
            <option value="Despeje">Despeje</option>
            <option value="Intercepción">Intercepción</option>
          </select>
        </div>
        <ZoneHeatmap heatmap={filteredHeatmap} points={filteredPoints} />
      </section>

      <DataQualityCard issues={analysis.dataQuality} />
    </main>
  );
}