import { TeamDisciplineSummary } from "../../domain/types";

export function DisciplineCard({ discipline }: { discipline: TeamDisciplineSummary }) {
  return (
    <div className="card text-sm space-y-1">
      <h3 className="font-semibold">Disciplina</h3>
      <div>TA propias: {discipline.ownYellowCards}</div>
      <div>TR propias: {discipline.ownRedCards}</div>
      <div>TA rivales: {discipline.opponentYellowCards}</div>
      <div>TR rivales: {discipline.opponentRedCards}</div>
    </div>
  );
}
