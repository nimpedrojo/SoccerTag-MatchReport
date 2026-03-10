import { describe, it, expect } from "vitest";
import sample from "../../src/fixtures/sample-match.json";
import { validateRawMatch } from "../../src/analysis/validation/validateInput";
import { analyzeMatch } from "../../src/analysis/derived/analyzeMatch";

describe("analyze pipeline", () => {
  it("returns score and minutes", () => {
    const val = validateRawMatch(sample);
    if (!val.ok) throw new Error("Validation failed");
    const analysis = analyzeMatch(val.value);
    expect(analysis.score.ownGoals).toBe(1);
    expect(analysis.minutesPlayed.find(p => p.playerNumber === "8")).toBeDefined();
  });
});
