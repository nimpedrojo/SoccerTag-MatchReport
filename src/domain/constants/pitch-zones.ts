export type PitchZone = {
  x: number;
  y: number;
};

// Coordenadas (0-100) para el mapa horizontal como en la app de toma de datos.
// Top = 0, Bottom = 100, Left = 0, Right = 100.
// Distribución visual: columnas 1-4 de izquierda a derecha, filas de arriba a abajo.
export const ZONE_COORDINATES: Record<string, PitchZone> = {
  "1": { x: 14, y: 18 },
  "2": { x: 14, y: 50 },
  "3": { x: 14, y: 82 },
  "4": { x: 38, y: 18 },
  "5": { x: 38, y: 50 },
  "6": { x: 38, y: 82 },
  "7": { x: 62, y: 18 },
  "8": { x: 62, y: 50 },
  "9": { x: 62, y: 82 },
  "10": { x: 86, y: 18 },
  "11": { x: 86, y: 50 },
  "12": { x: 86, y: 82 }
};

export const ZONE_LABELS: Record<string, string> = {
  "1": "Izquierda alta área propia",
  "2": "Izquierda media área propia",
  "3": "Izquierda baja área propia",
  "4": "Media alta izquierda",
  "5": "Media centro",
  "6": "Media baja izquierda",
  "7": "Media alta derecha",
  "8": "Media centro derecha",
  "9": "Media baja derecha",
  "10": "Derecha alta área rival",
  "11": "Derecha media área rival",
  "12": "Derecha baja área rival"
};
