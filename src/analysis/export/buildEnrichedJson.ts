import { RawMatchExport, MatchAnalysisResult } from "../../domain/types";

export function buildEnrichedJson(source: RawMatchExport, analysis: MatchAnalysisResult) {
  return {
    generatedAt: new Date().toISOString(),
    source,
    analysis
  };
}
