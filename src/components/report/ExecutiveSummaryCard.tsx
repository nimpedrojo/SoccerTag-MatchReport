import { MatchAnalysisResult } from "../../domain/types";

export function ExecutiveSummaryCard({ analysis }: { analysis: MatchAnalysisResult }) {
  return (
    <div className="card">
      <h2 className="font-semibold mb-2">Resumen ejecutivo</h2>
      <p className="text-sm text-muted-foreground">{analysis.summaryText}</p>
    </div>
  );
}
