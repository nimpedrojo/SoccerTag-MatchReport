import { NormalizedEvent, ScoreSummary, GoalEventSummary } from "../../domain/types";

export function buildScore(normalizedEvents: NormalizedEvent[]): { score: ScoreSummary; issues: string[] } {
  let ownGoals = 0;
  let opponentGoals = 0;
  const goalSequence: GoalEventSummary[] = [];
  const issues: string[] = [];

  normalizedEvents.forEach(ev => {
    if (ev.eventType !== "Gol") return;
    if (ev.team === "own") ownGoals++;
    else if (ev.team === "opponent") opponentGoals++;
    else issues.push(`Gol sin equipo en ${ev.minuteLabel}`);
    goalSequence.push({
      secondAbsolute: ev.secondAbsolute,
      minuteLabel: ev.minuteLabel,
      team: ev.team,
      playerNumber: ev.playerNumber
    });
  });

  return { score: { ownGoals, opponentGoals, goalSequence }, issues };
}
