import { MatchAnalysisResult } from "../../domain/types";

export function ScoreCard({ analysis }: { analysis: MatchAnalysisResult }) {
  const { score, meta } = analysis;
  return (
    <div className="card space-y-1">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Marcador</h2>
        <span className="text-xs text-muted-foreground">{meta.matchId}</span>
      </div>
      <div className="flex items-baseline gap-3">
        <span className="text-4xl font-bold">{score.ownGoals}</span>
        <span className="text-muted-foreground">vs</span>
        <span className="text-4xl font-bold">{score.opponentGoals}</span>
      </div>
      <p className="text-sm text-muted-foreground">
        {meta.homeTeam ?? "Propio"} vs {meta.awayTeam ?? "Rival"}
      </p>
      <div className="text-xs text-muted-foreground">
        {score.goalSequence.map(g => `${g.minuteLabel} ${g.team === "own" ? "P" : g.team === "opponent" ? "R" : "?"} ${g.playerNumber ?? ""}`).join(" · ")}
      </div>
    </div>
  );
}
