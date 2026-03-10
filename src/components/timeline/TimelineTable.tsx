import { NormalizedEvent } from "../../domain/types";

export function TimelineTable({ events }: { events: NormalizedEvent[] }) {
  return (
    <div className="card overflow-x-auto">
      <h2 className="font-semibold mb-2">Timeline</h2>
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-muted-foreground">
            <th>Min</th>
            <th>Parte</th>
            <th>Evento</th>
            <th>Equipo</th>
            <th>Jugador</th>
          </tr>
        </thead>
        <tbody>
          {events.map(ev => (
            <tr key={ev.id} className="border-t border-white/5">
              <td className="py-1">{ev.minuteLabel}</td>
              <td>{ev.period}</td>
              <td>{ev.eventType}</td>
              <td>{ev.team}</td>
              <td>{ev.playerNumber ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
