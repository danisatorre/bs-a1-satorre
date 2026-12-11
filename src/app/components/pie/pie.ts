import { Component } from '@angular/core';

@Component({
  selector: 'app-pie',
  templateUrl: './pie.html',
})
export class Pie {
  anio = new Date().getFullYear();
}