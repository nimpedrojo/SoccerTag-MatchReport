import { EventCountBucket, EventCountsSummary, MatchPeriod, NormalizedEvent, TeamSide } from "../../domain/types";

const bucket = (): EventCountBucket => ({ total: 0, own: 0, opponent: 0, unknown: 0 });

function addBucket(map: Record<string, EventCountBucket>, key: string, team: TeamSide) {
  if (!map[key]) map[key] = bucket();
  map[key].total += 1;
  if (team === "own") map[key].own += 1;
  else if (team === "opponent") map[key].opponent += 1;
  else map[key].unknown += 1;
}

export function buildEventCounts(events: NormalizedEvent[]): EventCountsSummary {
  const byEventType: Record<string, EventCountBucket> = {};
  const byZone: Record<string, number> = {};
  const byPlayer: Record<string, number> = {};
  const byPeriod: Record<MatchPeriod, number> = { "1T": 0, "2T": 0 };

  events.forEach(ev => {
    addBucket(byEventType, ev.eventType, ev.team);
    if (ev.zone) byZone[ev.zone] = (byZone[ev.zone] || 0) + 1;
    if (ev.playerNumber) byPlayer[ev.playerNumber] = (byPlayer[ev.playerNumber] || 0) + 1;
    byPeriod[ev.period] = (byPeriod[ev.period] || 0) + 1;
  });

  return { byEventType, byZone, byPlayer, byPeriod };
}
