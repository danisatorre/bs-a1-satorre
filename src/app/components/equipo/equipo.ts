import { Component } from '@angular/core';
import { MONITORES } from '../../data/club';
import { MonitorCard } from '../monitor-card/monitor-card';

@Component({
  imports: [MonitorCard],
  selector: 'app-equipo',
  templateUrl: './equipo.html',
})
export class Equipo {
  monitores = MONITORES;
}
