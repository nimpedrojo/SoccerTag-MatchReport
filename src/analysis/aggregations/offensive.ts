import { NormalizedEvent, OffensiveSummary } from "../../domain/types";

export function buildOffensive(events: NormalizedEvent[]): OffensiveSummary {
  const base: OffensiveSummary = {
    ownGoals: 0,
    ownShotsOnTarget: 0,
    ownShotsOffTarget: 0,
    ownCorners: 0,
    ownCrosses: 0,
    opponentGoals: 0,
    opponentShotsOnTarget: 0,
    opponentShotsOffTarget: 0,
    opponentCorners: 0,
    opponentCrosses: 0
  };

  events.forEach(ev => {
    const isOwn = ev.team === "own";
    switch (ev.eventType) {
      case "Gol":
        if (isOwn) base.ownGoals++; else if (ev.team === "opponent") base.opponentGoals++;
        break;
      case "Tiro a puerta":
        if (isOwn) base.ownShotsOnTarget++; else if (ev.team === "opponent") base.opponentShotsOnTarget++;
        break;
      case "Tiro fuera":
        if (isOwn) base.ownShotsOffTarget++; else if (ev.team === "opponent") base.opponentShotsOffTarget++;
        break;
      case "Corner":
        if (isOwn) base.ownCorners++; else if (ev.team === "opponent") base.opponentCorners++;
        break;
      case "Centro":
        if (isOwn) base.ownCrosses++; else if (ev.team === "opponent") base.opponentCrosses++;
        break;
    }
  });

  return base;
}
