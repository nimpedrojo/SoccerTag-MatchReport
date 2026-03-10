import { DataQualityIssue, NormalizedEvent } from "../../domain/types";

export function buildQualityIssues(events: NormalizedEvent[], lineupPlayers: Set<string>): DataQualityIssue[] {
  const issues: DataQualityIssue[] = [];

  events.forEach(ev => {
    if (!ev.eventType || ev.eventType === "Desconocido") {
      issues.push({ code: "EVENT_TYPE_MISSING", severity: "error", message: `Evento sin tipo en ${ev.minuteLabel}`, relatedEventId: ev.id });
    }
    if (ev.eventType === "Gol" && ev.team === "unknown") {
      issues.push({ code: "GOAL_NO_TEAM", severity: "warning", message: `Gol sin equipo en ${ev.minuteLabel}`, relatedEventId: ev.id });
    }
    if (ev.eventType === "Cambio") {
      if (!ev.changeOut) issues.push({ code: "SUB_NO_OUT", severity: "error", message: `Cambio sin cambio_out en ${ev.minuteLabel}`, relatedEventId: ev.id });
      if (!ev.changeIn) issues.push({ code: "SUB_NO_IN", severity: "error", message: `Cambio sin cambio_in en ${ev.minuteLabel}`, relatedEventId: ev.id });
      if (ev.changeOut && !lineupPlayers.has(ev.changeOut)) issues.push({ code: "SUB_OUT_NOT_IN_LINEUP", severity: "warning", message: `Sale ${ev.changeOut} que no está en lineup`, relatedEventId: ev.id, relatedPlayerNumber: ev.changeOut });
      if (ev.changeIn && !lineupPlayers.has(ev.changeIn)) issues.push({ code: "SUB_IN_NOT_IN_LINEUP", severity: "warning", message: `Entra ${ev.changeIn} que no está en lineup`, relatedEventId: ev.id, relatedPlayerNumber: ev.changeIn });
    }
    // Solo reportar jugadores fuera de lineup si el evento es del equipo propio
    if (ev.team !== "opponent" && ev.playerNumber && !lineupPlayers.has(ev.playerNumber)) {
      issues.push({ code: "PLAYER_NOT_IN_LINEUP", severity: "warning", message: `Jugador ${ev.playerNumber} no pertenece al lineup`, relatedEventId: ev.id, relatedPlayerNumber: ev.playerNumber });
    }
    if (ev.zone === undefined || ev.zone === null) {
      // no issue, just skip drawing
    }
  });

  return issues;
}
