import { MatchAnalysisResult } from "../../domain/types";

export function ReportHeader({ analysis }: { analysis: MatchAnalysisResult }) {
  return (
    <div className="card flex flex-col gap-1">
      <div className="text-sm text-muted-foreground">{analysis.meta.matchId}</div>
      <h1 className="text-2xl font-semibold">{analysis.meta.homeTeam ?? "Propio"} vs {analysis.meta.awayTeam ?? "Rival"}</h1>
      <div className="text-sm text-muted-foreground">Creado: {analysis.meta.createdAt}</div>
    </div>
  );
}
