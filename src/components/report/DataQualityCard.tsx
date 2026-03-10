import { DataQualityIssue } from "../../domain/types";

export function DataQualityCard({ issues }: { issues: DataQualityIssue[] }) {
  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-2">Calidad de datos</h2>
      {issues.length === 0 ? (
        <p className="text-sm text-success">Sin incidencias.</p>
      ) : (
        <ul className="space-y-1 text-sm">
          {issues.map((i, idx) => (
            <li key={idx} className={i.severity === "error" ? "text-red-400" : "text-amber-300"}>
              {i.code}: {i.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
