import { NgModule } from '@angular/core'; SerieListar
import { CommonModule } from '@angular/common';
import { SerieListar } from './serie-listar/serie-listar';

@NgModule({
  declarations: [SerieListar],
  imports: [CommonModule],
  exports: [  SerieListar]
})
export class SeriesModule { }
