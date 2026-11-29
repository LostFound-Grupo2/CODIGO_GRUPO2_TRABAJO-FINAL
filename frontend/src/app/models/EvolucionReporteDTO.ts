// HUF24: respuesta de GET /api/Reportes/evolucion
export interface EvolucionReporteDTO {
  periodo: string;
  perdidos: number;
  encontrados: number;
  total: number;
}
