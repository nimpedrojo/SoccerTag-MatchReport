import { describe, it, expect } from "vitest";
import { validateRawMatch } from "../../src/analysis/validation/validateInput";
import sample from "../../src/fixtures/sample-match.json";
import invalidLineup from "../../src/fixtures/invalid-duplicate-player.json";

describe("validateRawMatch", () => {
  it("accepts valid sample", () => {
    const res = validateRawMatch(sample);
    expect(res.ok).toBe(true);
  });

  it("rejects duplicate player", () => {
    const res = validateRawMatch(invalidLineup);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.message).toContain("Titulares duplicados");
  });
});
