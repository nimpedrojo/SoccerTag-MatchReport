import { matchExportSchema } from "../../domain/schemas/match";
import { RawMatchExport } from "../../domain/types";
import { ZodError } from "zod";

export function validateRawMatch(data: unknown): { ok: true; value: RawMatchExport } | { ok: false; message: string } {
  try {
    const parsed = matchExportSchema.parse(data);
    return { ok: true, value: parsed };
  } catch (err) {
    if (err instanceof ZodError) {
      return { ok: false, message: err.errors.map(e => `${e.path.join(".")}: ${e.message}`).join(" | ") };
    }
    return { ok: false, message: (err as Error).message };
  }
}
