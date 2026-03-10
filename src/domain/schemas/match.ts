import { z } from "zod";
import { MatchPeriod } from "../types";

const periodSchema = z.enum(["1T", "2T"]);

const selectionsSchema = z.record(z.string(), z.array(z.string()).optional());

export const rawEventSchema = z.object({
  matchId: z.string().optional(),
  period: periodSchema,
  tMatchMs: z.number().min(0),
  tWall: z.string().optional(),
  selections: selectionsSchema
});

export const matchExportSchema = z.object({
  meta: z.object({
    matchId: z.string().min(1, "meta.matchId obligatorio"),
    createdAt: z.string().optional(),
    teams: z
      .object({
        home: z.string().optional(),
        away: z.string().optional()
      })
      .optional(),
    configVersion: z.number().optional()
  }),
  lineup: z.object({
    ownTeam: z.object({
      starting: z
        .array(z.string())
        .length(11, "Debe haber 11 titulares")
        .refine(arr => new Set(arr).size === arr.length, "Titulares duplicados"),
      bench: z
        .array(z.string())
        .refine(arr => new Set(arr).size === arr.length, "Banquillo duplicado")
    })
  }).refine(val => {
    const { starting, bench } = val.ownTeam;
    const both = new Set([...starting, ...bench]);
    return both.size === starting.length + bench.length;
  }, { message: "Un dorsal no puede estar a la vez en titular y banquillo", path: ["ownTeam", "bench"] }),
  matchConfig: z.object({
    periodDurationsSec: z.object({
      firstHalf: z.number().positive("Duración 1T debe ser > 0"),
      secondHalf: z.number().positive("Duración 2T debe ser > 0")
    })
  }),
  events: z.array(rawEventSchema).min(1, "Debe haber eventos")
});

export type RawMatchExportSchema = z.infer<typeof matchExportSchema>;
export type RawEventSchema = z.infer<typeof rawEventSchema>;
