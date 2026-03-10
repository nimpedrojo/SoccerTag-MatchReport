import { MatchTimingConfig } from "../../domain/types";

export function MatchConfigPreviewCard({ config }: { config: MatchTimingConfig }) {
  return (
    <div className="card text-sm">
      <h3 className="font-semibold mb-1">Duración partes</h3>
      <div>1T: {config.firstHalfSec}s</div>
      <div>2T: {config.secondHalfSec}s</div>
    </div>
  );
}
