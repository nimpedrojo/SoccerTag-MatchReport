import { MatchAnalysisResult } from "../../domain/types";

export function MinutesPlayedSummaryCard({ analysis }: { analysis: MatchAnalysisResult }) {
  const avg = analysis.minutesPlayed.reduce((acc, m) => acc + m.totalSeconds, 0) / Math.max(analysis.minutesPlayed.length, 1);
  const avgMin = Math.round((avg / 60) * 10) / 10;
  return (
    <div className="card">
      <h3 className="font-semibold mb-1">Resumen minutos</h3>
      <p className="text-sm text-muted-foreground">Jugadores: {analysis.minutesPlayed.length}</p>
      <p className="text-sm text-muted-foreground">Media: {avgMin} min</p>
    </div>
  );
}
