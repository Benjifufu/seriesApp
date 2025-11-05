import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { App } from './app';
import { SeriesModule } from './serie/serie-module';

@NgModule({
  declarations: [App],
  imports: [BrowserModule, HttpClientModule, SeriesModule],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }
