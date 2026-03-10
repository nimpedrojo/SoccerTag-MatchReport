"use client";
import { useState } from "react";
import { TeamSide, MatchPeriod } from "../../domain/types";

type Props = { onChange: (f: { team?: TeamSide; period?: MatchPeriod }) => void };

export function PitchFilters({ onChange }: Props) {
  const [team, setTeam] = useState<TeamSide | undefined>(undefined);
  const [period, setPeriod] = useState<MatchPeriod | undefined>(undefined);
  return (
    <div className="flex gap-2 text-xs">
      <select
        className="bg-card2 border border-white/10 rounded px-2 py-1"
        value={team ?? ""}
        onChange={e => {
          const val = (e.target.value || undefined) as TeamSide | undefined;
          setTeam(val); onChange({ team: val, period });
        }}
      >
        <option value="">Equipo: todos</option>
        <option value="own">Propio</option>
        <option value="opponent">Rival</option>
      </select>
      <select
        className="bg-card2 border border-white/10 rounded px-2 py-1"
        value={period ?? ""}
        onChange={e => {
          const val = (e.target.value || undefined) as MatchPeriod | undefined;
          setPeriod(val); onChange({ team, period: val });
        }}
      >
        <option value="">Parte: todas</option>
        <option value="1T">1T</option>
        <option value="2T">2T</option>
      </select>
    </div>
  );
}
