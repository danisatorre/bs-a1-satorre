import { Component } from '@angular/core';
import { DIAS, HORARIO } from '../../data/club';

@Component({
  selector: 'app-horario',
  templateUrl: './horario.html',
})
export class Horario {
  dias = DIAS;
  sesiones = HORARIO;
}
