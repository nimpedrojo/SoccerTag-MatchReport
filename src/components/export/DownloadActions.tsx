"use client";

export function DownloadActions() {
  const downloadJson = async () => {
    const stored = sessionStorage.getItem("analysis");
    if (!stored) return;
    const blob = new Blob([stored], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "analysis.json";
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="card flex gap-2 items-center">
      <button className="bg-accent text-slate-900 px-3 py-1 rounded" onClick={downloadJson}>Descargar JSON enriquecido</button>
      <span className="text-xs text-muted-foreground">El análisis se genera en cliente; listo para compartir.</span>
    </div>
  );
}
