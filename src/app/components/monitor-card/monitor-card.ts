import { Component, input } from '@angular/core';
import { Monitor } from '../../data/club';

@Component({
  selector: 'app-monitor-card',
  templateUrl: './monitor-card.html',
})
export class MonitorCard {
  monitor = input.required<Monitor>();
}
