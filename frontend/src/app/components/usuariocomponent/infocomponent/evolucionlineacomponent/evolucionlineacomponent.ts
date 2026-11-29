import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { Reporteservice } from '../../../../services/reporteservice';
import { EvolucionReporteDTO } from '../../../../models/EvolucionReporteDTO';

// HUF24: Visualizar gráfico de líneas de evolución temporal de reportes
@Component({
  selector: 'app-evolucionlineacomponent',
  imports: [BaseChartDirective],
  templateUrl: './evolucionlineacomponent.html',
  styleUrl: './evolucionlineacomponent.css',
})
export class Evolucionlineacomponent implements OnInit {
  lista: EvolucionReporteDTO[] = [];
  agrupacion: 'DIA' | 'MES' = 'DIA';
  cargando = true;
  sinDatos = false;
  mensajeError = '';

  public chartType: 'line' = 'line';

  public chartData: ChartData<'line'> = { labels: [], datasets: [] };

  public chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: true, position: 'top' },
      title: { display: true, text: 'Evolución de reportes en el tiempo' },
    },
    scales: {
      x: { title: { display: true, text: 'Fecha del evento' } },
      y: {
        beginAtZero: true,
        ticks: { precision: 0 },
        title: { display: true, text: 'Cantidad de reportes' },
      },
    },
  };

  constructor(private rS: Reporteservice, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.cargar();
  }

  cambiarAgrupacion(a: 'DIA' | 'MES'): void {
    if (this.agrupacion === a) return;
    this.agrupacion = a;
    this.cargar();
  }

  cargar(): void {
    this.cargando = true;
    this.sinDatos = false;
    this.mensajeError = '';

    this.rS.obtenerEvolucion(this.agrupacion).subscribe({
      next: (data: EvolucionReporteDTO[]) => {
        this.lista = data ?? [];
        this.sinDatos = this.lista.length === 0;

        this.chartData = {
          labels: this.lista.map(item => item.periodo),
          datasets: [
            {
              label: 'Perdidos',
              data: this.lista.map(item => item.perdidos),
              borderColor: '#D97706',
              backgroundColor: 'rgba(217, 119, 6, 0.15)',
              pointBackgroundColor: '#D97706',
              tension: 0.3,
              fill: true,
            },
            {
              label: 'Encontrados',
              data: this.lista.map(item => item.encontrados),
              borderColor: '#1E40AF',
              backgroundColor: 'rgba(30, 64, 175, 0.12)',
              pointBackgroundColor: '#1E40AF',
              tension: 0.3,
              fill: true,
            },
            {
              label: 'Total',
              data: this.lista.map(item => item.total),
              borderColor: '#475467',
              borderDash: [6, 4],
              pointBackgroundColor: '#475467',
              tension: 0.3,
              fill: false,
            },
          ],
        };

        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar la evolución de reportes:', err);
        this.lista = [];
        this.sinDatos = true;
        this.mensajeError = 'No se pudo cargar la evolución temporal de reportes.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }
}
