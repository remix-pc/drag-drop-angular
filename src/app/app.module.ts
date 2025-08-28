import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { routes } from './app.routes';
import { AppComponent } from './app.component';
import { MainViewComponent } from './pages/main-view/main-view.component';

import {DragDropModule} from '@angular/cdk/drag-drop';

@NgModule({
  // No declarations needed for standalone components
  imports: [
    BrowserModule,
    DragDropModule,
    AppComponent,
    MainViewComponent
  ],
  providers: []
})
export class AppModule { }