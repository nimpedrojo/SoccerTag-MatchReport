import { NormalizedEvent, PitchPoint, ZoneHeatmapCell } from "../../domain/types";
import { ZONE_COORDINATES } from "../../domain/constants/pitch-zones";

export function mapEventsToPitchPoints(events: NormalizedEvent[]): { points: PitchPoint[]; zoneIssues: string[] } {
  const zoneIssues: string[] = [];
  const points: PitchPoint[] = [];

  events.forEach(ev => {
    if (!ev.zone) return;
    const coord = ZONE_COORDINATES[ev.zone];
    if (!coord) {
      zoneIssues.push(`Zona desconocida ${ev.zone} en ${ev.minuteLabel}`);
      return;
    }
    points.push({
      eventId: ev.id,
      x: coord.x,
      y: coord.y,
      team: ev.team,
      eventType: ev.eventType,
      playerNumber: ev.playerNumber,
      zone: ev.zone,
      minuteLabel: ev.minuteLabel
    });
  });

  return { points, zoneIssues };
}

export function buildZoneHeatmap(points: PitchPoint[]): ZoneHeatmapCell[] {
  const map = new Map<string, ZoneHeatmapCell>();
  points.forEach(p => {
    if (!map.has(p.zone!)) {
      map.set(p.zone!, { zone: p.zone!, count: 0, ownCount: 0, opponentCount: 0, unknownCount: 0 });
    }
    const cell = map.get(p.zone!)!;
    cell.count += 1;
    if (p.team === "own") cell.ownCount += 1;
    else if (p.team === "opponent") cell.opponentCount += 1;
    else cell.unknownCount += 1;
  });
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}
