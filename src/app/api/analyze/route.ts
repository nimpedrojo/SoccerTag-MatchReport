import { NextResponse } from "next/server";
import { validateRawMatch } from "../../../analysis/validation/validateInput";
import { analyzeMatch } from "../../../analysis/derived/analyzeMatch";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const val = validateRawMatch(body);
  if (!val.ok) {
    return NextResponse.json({ ok: false, error: val.message }, { status: 400 });
  }
  const analysis = analyzeMatch(val.value);
  return NextResponse.json({ ok: true, analysis });
}
