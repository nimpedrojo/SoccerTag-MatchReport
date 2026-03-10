import { ZoneHeatmapCell, TeamSide, PitchPoint } from "../../domain/types";
import { ZONE_COORDINATES } from "../../domain/constants/pitch-zones";

type Props = { heatmap: ZoneHeatmapCell[]; points: PitchPoint[] };

const width = 360;
const height = 240;

function PitchBackground() {
  return (
    <>
      <defs>
        <linearGradient id="pitchGreen" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0f6e45" />
          <stop offset="100%" stopColor="#0b5c38" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width={width - 2} height={height - 2} rx="12" ry="12" fill="url(#pitchGreen)" stroke="#0a3f29" />
      <line x1={width / 2} y1={0} x2={width / 2} y2={height} stroke="#b2d8c5" strokeWidth="1" />
      <rect x="0" y={height / 2 - 36} width={44} height={72} stroke="#b2d8c5" fill="none" />
      <rect x={width - 44} y={height / 2 - 36} width={44} height={72} stroke="#b2d8c5" fill="none" />
    </>
  );
}

function renderHeat(heatmap: ZoneHeatmapCell[], team: TeamSide, points: PitchPoint[]) {
  const max = Math.max(...heatmap.map(h => (team === "own" ? h.ownCount : h.opponentCount)), 1);
  return heatmap.map(cell => {
    const coord = ZONE_COORDINATES[cell.zone];
    if (!coord) return null;
    const mirroredX = team === "opponent" ? 100 - coord.x : coord.x;
    const mirroredY = team === "opponent" ? 100 - coord.y : coord.y;
    const x = (mirroredX / 100) * width;
    const y = (1 - mirroredY / 100) * height;
    const value = team === "own" ? cell.ownCount : cell.opponentCount;
    if (value === 0) return null;
    const radius = 10 + (value / max) * 18;
    const alpha = 0.25 + 0.55 * (value / max);
    const color = team === "own" ? `rgba(29,211,176,${alpha})` : `rgba(255,159,67,${alpha})`;
    const zoneEvents = points.filter(p => p.zone === cell.zone && p.team === team);
    const tooltip = zoneEvents.length
      ? zoneEvents
          .map(ev => `${ev.minuteLabel} · ${ev.eventType}${ev.playerNumber ? " #" + ev.playerNumber : ""}`)
          .join("\n")
      : "Sin eventos en la zona";
    return (
      <g key={`${team}-${cell.zone}`}>
        <circle cx={x} cy={y} r={radius} fill={color} stroke="rgba(255,255,255,0.25)">
          <title>{`Zona ${cell.zone} · ${value} eventos\n${tooltip}`}</title>
        </circle>
        <text x={x} y={y + 4} fontSize={10} textAnchor="middle" fill="#f0fff7">
          {cell.zone}
        </text>
      </g>
    );
  });
}

export function ZoneHeatmap({ heatmap, points }: Props) {
  return (
    <div className="grid md:grid-cols-2 gap-3">
      <HeatBlock title="Heatmap equipo propio" team="own" heatmap={heatmap} points={points} />
      <HeatBlock title="Heatmap equipo rival" team="opponent" heatmap={heatmap} points={points} />
    </div>
  );
}

function HeatBlock({ title, team, heatmap, points }: { title: string; team: TeamSide; heatmap: ZoneHeatmapCell[]; points: PitchPoint[] }) {
  return (
    <div className="bg-card2 rounded-xl border border-white/10 p-3">
      <h3 className="font-semibold mb-2">{title}</h3>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[230px]">
        <PitchBackground />
        {renderHeat(heatmap, team, points)}
      </svg>
    </div>
  );
}
