import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterLink } from '@angular/router';
import { HomeComponent } from './home/home';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink,HomeComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  }
