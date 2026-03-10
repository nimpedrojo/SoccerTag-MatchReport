import { NextResponse } from "next/server";
import { analyzeMatch } from "../../../analysis/derived/analyzeMatch";
import { validateRawMatch } from "../../../analysis/validation/validateInput";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const val = validateRawMatch(body);
  if (!val.ok) return NextResponse.json({ error: val.message }, { status: 400 });
  const analysis = analyzeMatch(val.value);
  const html = renderPrintableHtml(analysis);
  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": "attachment; filename=\"report.html\""
    }
  });
}

function renderPrintableHtml(analysis: any) {
  return `<!doctype html>
  <html><head><meta charset="utf-8"><title>Informe partido ${analysis.meta.matchId}</title>
  <style>body{font-family:Arial, sans-serif; padding:24px;} h1{margin-bottom:4px;} .muted{color:#555;} table{border-collapse:collapse;width:100%;}td,th{border:1px solid #ddd;padding:6px;} .badge{background:#eef;padding:2px 6px;border-radius:6px;}</style>
  </head><body>
  <h1>SoccerTag Match Report</h1>
  <div class="muted">${analysis.meta.matchId}</div>
  <h2>Marcador</h2>
  <p>${analysis.meta.homeTeam ?? "Propio"} ${analysis.score.ownGoals} - ${analysis.score.opponentGoals} ${analysis.meta.awayTeam ?? "Rival"}</p>
  <h2>Minutos jugados</h2>
  <table><thead><tr><th>Jugador</th><th>Min</th><th>mm:ss</th></tr></thead><tbody>
  ${analysis.minutesPlayed
    .map((p: any) => `<tr><td>${p.playerNumber}</td><td>${p.totalMinutesDecimal.toFixed(1)}</td><td>${p.totalTimeLabel}</td></tr>`)
    .join("")}
  </tbody></table>
  <h2>Resumen</h2>
  <p>${analysis.summaryText}</p>
  <h2>Calidad de datos</h2>
  <ul>${analysis.dataQuality.map((q: any) => `<li>${q.severity.toUpperCase()}: ${q.message}</li>`).join("")}</ul>
  </body></html>`;
}
