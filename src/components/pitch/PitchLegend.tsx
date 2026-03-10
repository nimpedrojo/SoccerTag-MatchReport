export function PitchLegend() {
  const items = [
    { color: "#3fe0ff", label: "Equipo propio" },
    { color: "#ff9f43", label: "Equipo rival" },
    { color: "#e8eefb", label: "Desconocido" }
  ];
  return (
    <div className="flex gap-3 text-xs text-muted-foreground flex-wrap">
      {items.map(i => (
        <span key={i.label} className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full" style={{ background: i.color }} />
          {i.label}
        </span>
      ))}
    </div>
  );
}
