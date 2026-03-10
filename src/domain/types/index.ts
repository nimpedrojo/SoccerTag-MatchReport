export type MatchPeriod = '1T' | '2T';
export type TeamSide = 'own' | 'opponent' | 'unknown';

export type RawMatchExport = {
  meta: {
    matchId: string;
    createdAt?: string;
    teams?: { home?: string; away?: string };
    configVersion?: number;
  };
  lineup: { ownTeam: { starting: string[]; bench: string[] } };
  matchConfig: { periodDurationsSec: { firstHalf: number; secondHalf: number } };
  events: RawEvent[];
};

export type RawEvent = {
  matchId?: string;
  period: MatchPeriod;
  tMatchMs: number;
  tWall?: string;
  selections: Record<string, string[] | undefined>;
};

export type NormalizedEvent = {
  id: string;
  sourceIndex: number;
  period: MatchPeriod;
  secondInPeriod: number;
  secondAbsolute: number;
  minuteLabel: string;
  eventType: string;
  team: TeamSide;
  playerNumber?: string;
  zone?: string;
  modifiers: string[];
  changeOut?: string;
  changeIn?: string;
  raw: RawEvent;
};

export type MatchMetaSummary = {
  matchId: string;
  createdAt?: string;
  homeTeam?: string;
  awayTeam?: string;
  configVersion?: number;
};

export type LineupSummary = { starting: string[]; bench: string[] };

export type MatchTimingConfig = {
  firstHalfSec: number;
  secondHalfSec: number;
  totalMatchSec: number;
};

export type PlayerMinutesSegment = {
  playerNumber: string;
  startSecond: number;
  endSecond: number;
};

export type PlayerMinutesSummary = {
  playerNumber: string;
  totalSeconds: number;
  totalMinutesDecimal: number;
  totalTimeLabel: string;
  startedMatch: boolean;
  endedMatchOnField: boolean;
  segments: PlayerMinutesSegment[];
};

export type GoalEventSummary = {
  secondAbsolute: number;
  minuteLabel: string;
  team: TeamSide;
  playerNumber?: string;
};

export type ScoreSummary = {
  ownGoals: number;
  opponentGoals: number;
  goalSequence: GoalEventSummary[];
};

export type EventCountBucket = {
  total: number;
  own: number;
  opponent: number;
  unknown: number;
};

export type EventCountsSummary = {
  byEventType: Record<string, EventCountBucket>;
  byZone: Record<string, number>;
  byPlayer: Record<string, number>;
  byPeriod: Record<MatchPeriod, number>;
};

export type TeamDisciplineSummary = {
  ownYellowCards: number;
  ownRedCards: number;
  opponentYellowCards: number;
  opponentRedCards: number;
};

export type OffensiveSummary = {
  ownGoals: number;
  ownShotsOnTarget: number;
  ownShotsOffTarget: number;
  ownCorners: number;
  ownCrosses: number;
  opponentGoals: number;
  opponentShotsOnTarget: number;
  opponentShotsOffTarget: number;
  opponentCorners: number;
  opponentCrosses: number;
};

export type DataQualityIssue = {
  code: string;
  severity: 'warning' | 'error';
  message: string;
  relatedEventId?: string;
  relatedPlayerNumber?: string;
};

export type PitchPoint = {
  eventId: string;
  x: number;
  y: number;
  team: TeamSide;
  eventType: string;
  playerNumber?: string;
  zone?: string;
  minuteLabel: string;
};

export type ZoneHeatmapCell = {
  zone: string;
  count: number;
  ownCount: number;
  opponentCount: number;
  unknownCount: number;
};

export type MatchAnalysisResult = {
  meta: MatchMetaSummary;
  lineup: LineupSummary;
  config: MatchTimingConfig;
  normalizedEvents: NormalizedEvent[];
  score: ScoreSummary;
  minutesPlayed: PlayerMinutesSummary[];
  eventCounts: EventCountsSummary;
  discipline: TeamDisciplineSummary;
  offensive: OffensiveSummary;
  pitchPoints: PitchPoint[];
  zoneHeatmap: ZoneHeatmapCell[];
  summaryText: string;
  dataQuality: DataQualityIssue[];
};
