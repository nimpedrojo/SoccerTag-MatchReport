import { MatchAnalysisResult } from "../../domain/types";

export function buildSummaryText(res: MatchAnalysisResult): string {
  const { score, meta, discipline, offensive, minutesPlayed, dataQuality } = res;
  const goalsText = `Resultado: ${meta.homeTeam ?? "Propio"} ${score.ownGoals} - ${score.opponentGoals} ${meta.awayTeam ?? "Rival"}.`;
  const goalsSeq = score.goalSequence.length
    ? "Goles: " + score.goalSequence.map(g => `${g.minuteLabel} ${sideLabel(g.team)}${g.playerNumber ? " (" + g.playerNumber + ")" : ""}`).join(", ")
    : "No se registraron goles propios.";
  const subs = buildSubSummary(res);
  const disciplineText = `Disciplina: ${discipline.ownYellowCards} TA propias, ${discipline.ownRedCards} TR propias; rivales ${discipline.opponentYellowCards} TA, ${discipline.opponentRedCards} TR.`;
  const offenseText = `Volumen ofensivo: ${offensive.ownShotsOnTarget} tiros a puerta y ${offensive.ownShotsOffTarget} fuera; ${offensive.ownCorners} corners; ${offensive.ownCrosses} centros.`;
  const quality = dataQuality.length ? `Incidencias de calidad: ${dataQuality.length}. Revísalas en la sección de calidad.` : "Sin incidencias relevantes de calidad de datos.";
  return [goalsText, goalsSeq, subs, disciplineText, offenseText, quality].join(" ");
}

function sideLabel(team: string) {
  if (team === "own") return "Propio";
  if (team === "opponent") return "Rival";
  return "Desconocido";
}

function buildSubSummary(res: MatchAnalysisResult): string {
  const subs = res.normalizedEvents.filter(e => e.eventType === "Cambio" && e.team === "own");
  if (!subs.length) return "No se registraron cambios propios.";
  const mapped = subs.map(s => `${s.minuteLabel}: ${s.changeOut ?? "?"} → ${s.changeIn ?? "?"}`);
  return "Cambios propios: " + mapped.join("; ") + ".";
}
