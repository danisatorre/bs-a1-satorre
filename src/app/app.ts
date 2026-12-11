import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Cabecera } from './components/cabecera/cabecera';
import { Actividades } from './components/actividades/actividades';
import { Horario } from './components/horario/horario';
import { Equipo } from './components/equipo/equipo';

@Component({
  imports: [Navbar, Cabecera, Actividades, Horario, Equipo],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}