import { describe, it, expect } from "vitest";
import sample from "../../src/fixtures/sample-match-with-substitutions.json";
import { normalizeEvents } from "../../src/analysis/parser/normalizeEvents";
import { calcMinutesPlayed } from "../../src/analysis/minutes/calcMinutes";

describe("minutes calculation", () => {
  it("splits segments with substitutions", () => {
    const norm = normalizeEvents(sample as any);
    const total = sample.matchConfig.periodDurationsSec.firstHalf + sample.matchConfig.periodDurationsSec.secondHalf;
    const res = calcMinutesPlayed({
      normalizedEvents: norm,
      starting: sample.lineup.ownTeam.starting,
      bench: sample.lineup.ownTeam.bench,
      totalMatchSec: total
    });
    const player7 = res.minutes.find(m => m.playerNumber === "7");
    expect(player7?.segments[0].endSecond).toBe(120);
    const player12 = res.minutes.find(m => m.playerNumber === "12");
    expect(player12?.segments[0].startSecond).toBe(120);
  });
});
