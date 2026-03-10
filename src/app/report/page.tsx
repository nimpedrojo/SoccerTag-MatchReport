"use client";

import { useEffect, useState } from "react";
import { MatchAnalysisResult } from "../../domain/types";
import { ZoneHeatmap } from "../../components/pitch/ZoneHeatmap";
import { MinutesPlayedTable } from "../../components/report/MinutesPlayedTable";
import { ScoreCard } from "../../components/report/ScoreCard";
import { DataQualityCard } from "../../components/report/DataQualityCard";
import Link from "next/link";

export default function ReportPage() {
  const [analysis, setAnalysis] = useState<MatchAnalysisResult | null>(null);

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
        <ZoneHeatmap heatmap={analysis.zoneHeatmap} points={analysis.pitchPoints} />
      </section>
      <DataQualityCard issues={analysis.dataQuality} />
    </main>
  );
}
