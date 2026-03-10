import { MatchAnalysisResult } from "../../domain/types";

export function ScoreCard({ analysis }: { analysis: MatchAnalysisResult }) {
  const { score, meta } = analysis;
  const homeName = meta.homeTeam ?? "Equipo propio";
  const awayName = meta.awayTeam ?? "Equipo rival";
  const teamLabel = (team: string) => {
    if (team === "own") return homeName;
    if (team === "opponent") return awayName;
    return "Equipo desconocido";
  };
  const cardEvents = analysis.normalizedEvents
    .filter(e => e.eventType === "Tarjeta amarilla" || e.eventType === "Tarjeta roja")
    .sort((a, b) => a.secondAbsolute - b.secondAbsolute);

  const cardIcon = (type: string) => (type === "Tarjeta roja" ? "🟥" : "🟨");
  const cardLabel = (e: any) =>
    `${e.minuteLabel} ${e.eventType} para ${teamLabel(e.team)}${e.playerNumber ? " - número " + e.playerNumber : ""}`;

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
        {homeName} vs {awayName}
      </p>
      <div className="text-xs text-muted-foreground space-y-2 pt-2 border-t border-white/10">
        <div className="text-sm font-bold text-white">Goles</div>
        {score.goalSequence.length === 0 ? (
          <div>Sin goles registrados.</div>
        ) : (
          score.goalSequence.map((g, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span style={{ color: g.team === "opponent" ? "#ff6b6b" : "inherit" }}>⚽</span>
              <span>
                {g.minuteLabel} Gol del {teamLabel(g.team)}
                {g.playerNumber ? ` - número ${g.playerNumber}` : ""}
              </span>
            </div>
          ))
        )}
      </div>
      {cardEvents.length > 0 && (
        <div className="text-xs text-muted-foreground space-y-2 pt-3 border-t border-white/10">
          <div className="text-sm font-bold text-white">Amonestaciones</div>
          {cardEvents.map((c, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span>{cardIcon(c.eventType)}</span>
              <span>{cardLabel(c)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
