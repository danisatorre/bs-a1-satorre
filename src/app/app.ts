import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Cabecera } from './components/cabecera/cabecera';
import { Actividades } from './components/actividades/actividades';
import { Horario } from './components/horario/horario';
import { Equipo } from './components/equipo/equipo';
import { Preguntas } from './components/preguntas/preguntas';
import { Pie } from './components/pie/pie';

@Component({
  imports: [Navbar, Cabecera, Actividades, Horario, Equipo, Preguntas, Pie],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}