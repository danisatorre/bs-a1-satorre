import { Component } from '@angular/core';
import { PREGUNTAS } from '../../data/club';

@Component({
  selector: 'app-preguntas',
  templateUrl: './preguntas.html',
})
export class Preguntas {
  preguntas = PREGUNTAS;
}