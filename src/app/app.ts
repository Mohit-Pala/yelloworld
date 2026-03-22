import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initializeApp } from 'firebase/app';
import { env } from './env';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('yelloworld');
}

// Initialize Firebase with values from `env` (replace placeholders in env.ts)
initializeApp(env.firebaseConfig);
