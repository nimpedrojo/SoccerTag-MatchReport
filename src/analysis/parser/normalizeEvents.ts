import { RawEvent, RawMatchExport, NormalizedEvent, MatchPeriod, TeamSide } from "../../domain/types";

const TEAM_MAP: Record<string, TeamSide> = {
  "Equipo propio": "own",
  "Equipo rival": "opponent",
  "Propio": "own",
  "Rival": "opponent",
  "Home": "own",
  "Away": "opponent"
};

function mapTeam(raw?: string[]): TeamSide {
  if (!raw || raw.length === 0) return "unknown";
  const value = raw[0];
  return TEAM_MAP[value] ?? "unknown";
}

function minuteLabelFromSeconds(sec: number): string {
  const min = Math.floor(sec / 60);
  return `${min}'`;
}

export function normalizeEvents(input: RawMatchExport): NormalizedEvent[] {
  const fh = input.matchConfig.periodDurationsSec.firstHalf;
  const normalized: NormalizedEvent[] = input.events
    .map((ev: RawEvent, idx) => {
      const secondInPeriod = Math.round(ev.tMatchMs / 1000);
      const baseOffset = ev.period === "1T" ? 0 : fh;
      const secondAbsolute = baseOffset + secondInPeriod;
      const eventType = ev.selections?.evento?.[0] ?? "Desconocido";
      const team = mapTeam(ev.selections?.equipo);
      const playerNumber = ev.selections?.jugador?.[0];
      const zone = ev.selections?.zona?.[0];
      const modifiers = ev.selections?.modificador?.filter(Boolean) ?? [];
      const changeOut = ev.selections?.cambio_out?.[0];
      const changeIn = ev.selections?.cambio_in?.[0];

      return {
        id: `${ev.period}-${ev.tMatchMs}-${idx}`,
        sourceIndex: idx,
        period: ev.period as MatchPeriod,
        secondInPeriod,
        secondAbsolute,
        minuteLabel: minuteLabelFromSeconds(secondAbsolute),
        eventType,
        team,
        playerNumber,
        zone,
        modifiers,
        changeOut,
        changeIn,
        raw: ev
      };
    })
    .sort((a, b) => {
      if (a.period !== b.period) return a.period === "1T" ? -1 : 1;
      if (a.secondInPeriod !== b.secondInPeriod) return a.secondInPeriod - b.secondInPeriod;
      return a.sourceIndex - b.sourceIndex;
    });

  return normalized;
}
