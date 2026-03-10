import { RawMatchExport } from "../../domain/types";

export function MatchMetaPreview({ data }: { data: RawMatchExport }) {
  return (
    <div className="card text-sm space-y-1">
      <div>ID: {data.meta.matchId}</div>
      <div>Equipos: {data.meta.teams?.home} vs {data.meta.teams?.away}</div>
      <div>Eventos: {data.events.length}</div>
    </div>
  );
}
