import { PitchPoint } from "../../domain/types";

type Props = { points: PitchPoint[] };

const width = 360;
const height = 240;

function color(team: string) {
  if (team === "own") return "#1dd3b0";
  if (team === "opponent") return "#ff9f43";
  return "#9fb3d1";
}

export function PitchEventMap({ points }: Props) {
  return (
    <div className="bg-card2 rounded-xl border border-white/10 p-3">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[260px]">
        <defs>
          <linearGradient id="pitchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0f6e45" />
            <stop offset="100%" stopColor="#0b5c38" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width={width - 2} height={height - 2} rx="12" ry="12" fill="url(#pitchGrad)" stroke="#0a3f29" />
        <line x1={width / 2} y1={0} x2={width / 2} y2={height} stroke="#b2d8c5" strokeWidth="1" />
        <rect x="0" y={height / 2 - 36} width={44} height={72} stroke="#b2d8c5" fill="none" />
        <rect x={width - 44} y={height / 2 - 36} width={44} height={72} stroke="#b2d8c5" fill="none" />
        {/* Flecha de dirección de ataque (izquierda -> derecha) */}
        <g opacity="0.7">
          <line x1="30" y1={height - 16} x2={width - 40} y2={height - 16} stroke="#f5f7fa" strokeWidth="3" markerEnd="url(#arrowHead)" />
          <text x={width / 2} y={height - 22} fontSize="11" textAnchor="middle" fill="#f5f7fa">Ataque →</text>
          <defs>
            <marker id="arrowHead" markerWidth="8" markerHeight="6" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,6 L8,3 z" fill="#f5f7fa" />
            </marker>
          </defs>
        </g>
        {/* puntos */}
        {points.map(p => {
          const x = (p.x / 100) * width;
          const y = (1 - p.y / 100) * height; // origen arriba-izquierda para alinear con app
          return (
            <g key={p.eventId}>
              <circle cx={x} cy={y} r={7} fill={color(p.team)} opacity={0.9}>
                <title>{`${p.minuteLabel} · ${p.eventType} · ${p.playerNumber ?? "?"}`}</title>
              </circle>
              <text x={x} y={y - 10} fontSize={9} textAnchor="middle" fill="#f0fff7">
                {p.eventType === "Gol" ? "●" : p.eventType[0]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
