# Reglas de análisis
- Marcador: contar solo eventos `Gol`; goles sin equipo generan warning y no suman.
- Minutos: titulares arrancan en 0; cambios cierran/abren tramos; se cierran al final del partido según `matchConfig`; no se deduce salida por tarjetas.
- Agregaciones: conteos por tipo, equipo, parte, jugador, zona.
- Disciplina: TA/TR por equipo.
- Ofensivo: goles, tiros a puerta/fuera, corners, centros por equipo.
- Orden cronológico: por parte, `tMatchMs`, índice original.
- Calidad de datos: eventos sin tipo, goles sin equipo, cambios incompletos o incoherentes, jugadores fuera de lineup, zonas desconocidas.
- Resumen textual: determinista, basado solo en datos disponibles.
