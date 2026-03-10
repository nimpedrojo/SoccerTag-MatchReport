import { NormalizedEvent, TeamDisciplineSummary } from "../../domain/types";

export function buildDiscipline(events: NormalizedEvent[]): TeamDisciplineSummary {
  const res: TeamDisciplineSummary = {
    ownYellowCards: 0,
    ownRedCards: 0,
    opponentYellowCards: 0,
    opponentRedCards: 0
  };

  events.forEach(ev => {
    if (ev.eventType === "Tarjeta amarilla") {
      if (ev.team === "own") res.ownYellowCards++; else if (ev.team === "opponent") res.opponentYellowCards++;
    }
    if (ev.eventType === "Tarjeta roja") {
      if (ev.team === "own") res.ownRedCards++; else if (ev.team === "opponent") res.opponentRedCards++;
    }
  });

  return res;
}
