import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Cabecera } from './components/cabecera/cabecera';

@Component({
  imports: [Navbar, Cabecera],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}