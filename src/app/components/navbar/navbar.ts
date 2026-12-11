import { Component } from '@angular/core';
import { ACTIVIDADES } from '../../data/club';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
})
export class Navbar {
  actividades = ACTIVIDADES;
}