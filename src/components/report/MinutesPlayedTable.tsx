import { MatchAnalysisResult } from "../../domain/types";

export function MinutesPlayedTable({ analysis }: { analysis: MatchAnalysisResult }) {
  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-2">Minutos jugados</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-muted-foreground">
              <th className="py-2">Jugador</th>
              <th>Min</th>
              <th>mm:ss</th>
              <th>Tramos</th>
            </tr>
          </thead>
          <tbody>
            {analysis.minutesPlayed.map(row => (
              <tr key={row.playerNumber} className="border-t border-white/5">
                <td className="py-2">{row.playerNumber}</td>
                <td>{row.totalMinutesDecimal.toFixed(1)}</td>
                <td>{row.totalTimeLabel}</td>
                <td className="text-muted-foreground">
                  {row.segments.map((s, i) => (
                    <span key={i} className="mr-2">
                      {formatSeg(s.startSecond)}-{formatSeg(s.endSecond)}
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function formatSeg(sec: number) {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}
