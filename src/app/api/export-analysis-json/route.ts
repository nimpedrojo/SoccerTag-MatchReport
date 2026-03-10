import { NextResponse } from "next/server";
import { buildEnrichedJson } from "../../../analysis/export/buildEnrichedJson";
import { validateRawMatch } from "../../../analysis/validation/validateInput";
import { analyzeMatch } from "../../../analysis/derived/analyzeMatch";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const val = validateRawMatch(body?.source ?? body);
  if (!val.ok) return NextResponse.json({ ok: false, error: val.message }, { status: 400 });
  const analysis = body?.analysis ?? analyzeMatch(val.value);
  const enriched = buildEnrichedJson(val.value, analysis);
  return NextResponse.json(enriched, {
    headers: {
      "Content-Disposition": "attachment; filename=\"analysis.json\""
    }
  });
}
