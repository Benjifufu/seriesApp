import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie.model';
import { SeriesService } from '../series.service';

@Component({
  selector: 'app-serie-listar',
  standalone: false,
  templateUrl: './serie-listar.html',
  styleUrls: ['./serie-listar.css']
})
export class SerieListar implements OnInit {
  series: Serie[] = [];
  selectedSerie?: Serie;
  averageSeasons = 0;

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe((data) => {
      this.series = data;
      this.calculateAverageSeasons();
      if (this.series.length > 0) this.selectSerie(this.series[0]);
    });
  }

  calculateAverageSeasons(): void {
    const total = this.series.reduce((sum, s) => sum + s.seasons, 0);
    this.averageSeasons = total / this.series.length;
  }

  selectSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }
}
