import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Cabecera } from './components/cabecera/cabecera';
import { Actividades } from './components/actividades/actividades';

@Component({
  imports: [Navbar, Cabecera, Actividades],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}