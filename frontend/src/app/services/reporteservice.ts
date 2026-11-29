import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { EvolucionReporteDTO } from '../models/EvolucionReporteDTO';
import { ReporteDTO } from '../models/ReporteDTO';
import { TotalDTO } from './TotalDTO';

@Injectable({
  providedIn: 'root',
})
export class Reporteservice {

  private apiURL = `${environment.base}/api/Reportes`

  constructor(private http: HttpClient) {}

  getReportes(): Observable<ReporteDTO[]> {
    return this.http.get<ReporteDTO[]>(this.apiURL);
  }

  getReportesActivos(): Observable<ReporteDTO[]> {
    return this.http.get<ReporteDTO[]>(`${this.apiURL}/activos`);
  }

  listarReportesPorTipo(tipo?: string): Observable<ReporteDTO[]> {
    const filtro = (tipo ?? 'TODOS').trim().toUpperCase();
    if (!filtro || filtro === 'TODOS') {
      return this.getReportesActivos();
    }
    const params = new HttpParams().set('tipo', filtro);
    return this.http.get<ReporteDTO[]>(`${this.apiURL}/por-tipo`, { params });
  }

  insert(dto: ReporteDTO): Observable<ReporteDTO> {
    return this.http.post<ReporteDTO>(this.apiURL, dto)
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`)
  }
  getTotalByCategory(): Observable<TotalDTO[]> {
    return this.http.get<TotalDTO[]>(`${this.apiURL}/total-category`);
  }
  listPorusuario():Observable<ReporteDTO[]>{
     return this.http.get<ReporteDTO[]>(`${this.apiURL}/listar-id-usuario`);
  }
  insertPorusuario(reporte: any): Observable<ReporteDTO> {
  return this.http.post<ReporteDTO>(`${this.apiURL}/registrar-id-usuario`, reporte);
}

  // HUF24: evolución temporal de reportes (agrupacion: 'DIA' o 'MES')
  obtenerEvolucion(agrupacion: 'DIA' | 'MES' = 'DIA'): Observable<EvolucionReporteDTO[]> {
    const params = new HttpParams().set('agrupacion', agrupacion);
    return this.http.get<EvolucionReporteDTO[]>(`${this.apiURL}/evolucion`, { params });
  }
}
