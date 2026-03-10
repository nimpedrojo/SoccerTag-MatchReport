import { OffensiveSummary } from "../../domain/types";

export function OffensiveSummaryCard({ offensive }: { offensive: OffensiveSummary }) {
  return (
    <div className="card text-sm space-y-1">
      <h3 className="font-semibold">Volumen ofensivo</h3>
      <div>Goles: {offensive.ownGoals} propios / {offensive.opponentGoals} rivales</div>
      <div>Tiros a puerta: {offensive.ownShotsOnTarget} / {offensive.opponentShotsOnTarget}</div>
      <div>Tiros fuera: {offensive.ownShotsOffTarget} / {offensive.opponentShotsOffTarget}</div>
      <div>Corners: {offensive.ownCorners} / {offensive.opponentCorners}</div>
      <div>Centros: {offensive.ownCrosses} / {offensive.opponentCrosses}</div>
    </div>
  );
}
