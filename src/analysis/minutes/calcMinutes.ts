import { NormalizedEvent, PlayerMinutesSegment, PlayerMinutesSummary, TeamSide } from "../../domain/types";

type MinutesInput = {
  normalizedEvents: NormalizedEvent[];
  starting: string[];
  bench: string[];
  totalMatchSec: number;
};

export function calcMinutesPlayed({ normalizedEvents, starting, bench, totalMatchSec }: MinutesInput): { minutes: PlayerMinutesSummary[]; issues: string[] } {
  const issues: string[] = [];
  const intervals = new Map<string, PlayerMinutesSegment[]>();
  const onField = new Set<string>();

  starting.forEach(p => {
    onField.add(p);
    intervals.set(p, [{ playerNumber: p, startSecond: 0, endSecond: totalMatchSec }]); // provisional end, will adjust
  });

  // Apply changes
  normalizedEvents.forEach(ev => {
    if (ev.eventType !== "Cambio") return;
    if (ev.team !== "own") {
      issues.push(`Cambio de equipo rival ignorado en ${ev.minuteLabel}`);
      return;
    }
    const outP = ev.changeOut;
    const inP = ev.changeIn;
    if (!outP || !inP) {
      issues.push(`Cambio incompleto en ${ev.minuteLabel}`);
      return;
    }
    if (!onField.has(outP)) issues.push(`Sale jugador no en campo (${outP}) en ${ev.minuteLabel}`);
    if (onField.has(inP)) issues.push(`Entra jugador ya en campo (${inP}) en ${ev.minuteLabel}`);
    // close out
    if (intervals.has(outP)) {
      const arr = intervals.get(outP)!;
      const open = arr.find(s => s.endSecond === totalMatchSec && s.startSecond <= ev.secondAbsolute);
      if (open) open.endSecond = ev.secondAbsolute;
    } else {
      intervals.set(outP, [{ playerNumber: outP, startSecond: 0, endSecond: ev.secondAbsolute }]);
    }
    onField.delete(outP);
    // open in
    onField.add(inP);
    const inArr = intervals.get(inP) ?? [];
    inArr.push({ playerNumber: inP, startSecond: ev.secondAbsolute, endSecond: totalMatchSec });
    intervals.set(inP, inArr);
  });

  // finalize
  const allPlayers = new Set<string>([...starting, ...bench]);
  normalizedEvents.forEach(ev => {
    if (ev.changeIn) allPlayers.add(ev.changeIn);
    if (ev.changeOut) allPlayers.add(ev.changeOut);
  });

  const minutes: PlayerMinutesSummary[] = [];
  allPlayers.forEach(player => {
    const segs = intervals.get(player) ?? [];
    let totalSeconds = 0;
    segs.forEach(s => {
      if (s.endSecond < s.startSecond) {
        issues.push(`Tramo negativo para ${player}`);
        return;
      }
      totalSeconds += s.endSecond - s.startSecond;
    });
    const totalMinutesDecimal = Math.round((totalSeconds / 60) * 10) / 10;
    const mm = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, "0");
    const ss = Math.round(totalSeconds % 60)
      .toString()
      .padStart(2, "0");
    minutes.push({
      playerNumber: player,
      totalSeconds,
      totalMinutesDecimal,
      totalTimeLabel: `${mm}:${ss}`,
      startedMatch: starting.includes(player),
      endedMatchOnField: onField.has(player),
      segments: segs
    });
  });

  minutes.sort((a, b) => b.totalSeconds - a.totalSeconds);

  return { minutes, issues };
}
