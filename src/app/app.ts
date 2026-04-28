import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { SnackbarComponent } from './components/snackbar/snackbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, 
    Header, 
    Footer,
    SnackbarComponent
  ],
  templateUrl: './app.html',
})
export class App {}