import { LineupSummary } from "../../domain/types";

export function LineupPreviewCard({ lineup }: { lineup: LineupSummary }) {
  return (
    <div className="card text-sm">
      <h3 className="font-semibold mb-1">Alineación</h3>
      <div>Titulares: {lineup.starting.join(", ")}</div>
      <div>Banquillo: {lineup.bench.join(", ")}</div>
    </div>
  );
}
