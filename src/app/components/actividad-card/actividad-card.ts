import { Component, input } from '@angular/core';
import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Actividad } from '../../data/club';

@Component({
  imports: [CurrencyPipe, UpperCasePipe],
  selector: 'app-actividad-card',
  templateUrl: './actividad-card.html',
})
export class ActividadCard {
  actividad = input.required<Actividad>();
}
