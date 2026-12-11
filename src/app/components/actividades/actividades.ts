import { Component } from '@angular/core';
import { ACTIVIDADES } from '../../data/club';
import { ActividadCard } from '../actividad-card/actividad-card';

@Component({
  imports: [ActividadCard],
  selector: 'app-actividades',
  templateUrl: './actividades.html',
})
export class Actividades {
  actividades = ACTIVIDADES;
}
