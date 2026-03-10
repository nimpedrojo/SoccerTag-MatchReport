import { RawMatchExport, MatchAnalysisResult } from "../../domain/types";
import { normalizeEvents } from "../parser/normalizeEvents";
import { buildScore } from "../scoreboard/scoreboard";
import { calcMinutesPlayed } from "../minutes/calcMinutes";
import { buildEventCounts } from "../aggregations/events";
import { buildDiscipline } from "../aggregations/discipline";
import { buildOffensive } from "../aggregations/offensive";
import { mapEventsToPitchPoints, buildZoneHeatmap } from "../pitch/pitch-mapper";
import { buildQualityIssues } from "../quality/quality-engine";
import { buildSummaryText } from "../summary/summary-text";

export function analyzeMatch(raw: RawMatchExport): MatchAnalysisResult {
  const normalizedEvents = normalizeEvents(raw);
  const lineupSet = new Set([...raw.lineup.ownTeam.starting, ...raw.lineup.ownTeam.bench]);
  const { score, issues: scoreIssues } = buildScore(normalizedEvents);
  const totalMatchSec = raw.matchConfig.periodDurationsSec.firstHalf + raw.matchConfig.periodDurationsSec.secondHalf;
  const { minutes, issues: minuteIssues } = calcMinutesPlayed({
    normalizedEvents,
    starting: raw.lineup.ownTeam.starting,
    bench: raw.lineup.ownTeam.bench,
    totalMatchSec
  });
  const eventCounts = buildEventCounts(normalizedEvents);
  const discipline = buildDiscipline(normalizedEvents);
  const offensive = buildOffensive(normalizedEvents);
  const { points, zoneIssues } = mapEventsToPitchPoints(normalizedEvents);
  const zoneHeatmap = buildZoneHeatmap(points);
  const quality = [
    ...buildQualityIssues(normalizedEvents, lineupSet),
    ...scoreIssues.map(msg => ({ code: "SCORE_WARNING", severity: "warning", message: msg })),
    ...minuteIssues.map(msg => ({ code: "MINUTES_WARNING", severity: "warning", message: msg })),
    ...zoneIssues.map(msg => ({ code: "ZONE_WARNING", severity: "warning", message: msg }))
  ];
  const summaryText = buildSummaryText({
    meta: {
      matchId: raw.meta.matchId,
      createdAt: raw.meta.createdAt,
      homeTeam: raw.meta.teams?.home,
      awayTeam: raw.meta.teams?.away,
      configVersion: raw.meta.configVersion
    },
    lineup: { starting: raw.lineup.ownTeam.starting, bench: raw.lineup.ownTeam.bench },
    config: {
      firstHalfSec: raw.matchConfig.periodDurationsSec.firstHalf,
      secondHalfSec: raw.matchConfig.periodDurationsSec.secondHalf,
      totalMatchSec
    },
    normalizedEvents,
    score,
    minutesPlayed: minutes,
    eventCounts,
    discipline,
    offensive,
    pitchPoints: points,
    zoneHeatmap,
    summaryText: "",
    dataQuality: quality
  });

  return {
    meta: {
      matchId: raw.meta.matchId,
      createdAt: raw.meta.createdAt,
      homeTeam: raw.meta.teams?.home,
      awayTeam: raw.meta.teams?.away,
      configVersion: raw.meta.configVersion
    },
    lineup: { starting: raw.lineup.ownTeam.starting, bench: raw.lineup.ownTeam.bench },
    config: {
      firstHalfSec: raw.matchConfig.periodDurationsSec.firstHalf,
      secondHalfSec: raw.matchConfig.periodDurationsSec.secondHalf,
      totalMatchSec
    },
    normalizedEvents,
    score,
    minutesPlayed: minutes,
    eventCounts,
    discipline,
    offensive,
    pitchPoints: points,
    zoneHeatmap,
    summaryText,
    dataQuality: quality
  };
}
