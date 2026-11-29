import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { Coincidenciaservice } from '../../../../services/coincidenciaservice';
import { DistribucionSimilitudDTO } from '../../../../models/DistribucionSimilitudDTO';

// HUF25: Visualizar gráfico de distribución de similitud de coincidencias
@Component({
  selector: 'app-distribucionsimilitudcomponent',
  imports: [BaseChartDirective],
  templateUrl: './distribucionsimilitudcomponent.html',
  styleUrl: './distribucionsimilitudcomponent.css',
})
export class Distribucionsimilitudcomponent implements OnInit {
  lista: DistribucionSimilitudDTO[] = [];
  total = 0;
  cargando = true;
  sinDatos = false;
  mensajeError = '';

  // Colores por rango: de gris (baja) a verde (alta similitud)
  private colores = ['#98A2B3', '#F79009', '#FDB022', '#32D583', '#039855'];

  public chartType: 'bar' = 'bar';

  public chartData: ChartData<'bar'> = { labels: [], datasets: [] };

  public chartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Distribución de similitud de coincidencias' },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const cantidad = Number(ctx.parsed.y ?? 0);
            const pct = this.total > 0 ? ((cantidad * 100) / this.total).toFixed(1) : '0';
            return ` ${cantidad} coincidencia(s) (${pct} % del total)`;
          },
        },
      },
    },
    scales: {
      x: { title: { display: true, text: 'Rango de similitud' } },
      y: {
        beginAtZero: true,
        ticks: { precision: 0 },
        title: { display: true, text: 'Cantidad de coincidencias' },
      },
    },
  };

  constructor(private cS: Coincidenciaservice, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando = true;
    this.sinDatos = false;
    this.mensajeError = '';

    this.cS.obtenerDistribucionSimilitud().subscribe({
      next: (data: DistribucionSimilitudDTO[]) => {
        this.lista = data ?? [];
        this.total = this.lista.reduce((suma, item) => suma + item.cantidad, 0);
        this.sinDatos = this.total === 0;

        this.chartData = {
          labels: this.lista.map(item => item.rango),
          datasets: [
            {
              label: 'Coincidencias',
              data: this.lista.map(item => item.cantidad),
              backgroundColor: this.lista.map((_, i) => this.colores[i] ?? '#12324a'),
              borderRadius: 6,
            },
          ],
        };

        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar la distribución de similitud:', err);
        this.lista = [];
        this.sinDatos = true;
        this.mensajeError = 'No se pudo cargar la distribución de similitud.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }

  // Coincidencias que superan el umbral de notificación (80 %)
  altas(): number {
    return this.lista.find(item => item.rango === '80-100 %')?.cantidad ?? 0;
  }
}
