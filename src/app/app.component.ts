import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastComponent } from './shared/components/toast/toast.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
  imports: [
    RouterOutlet,
    ToastComponent
  ],
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'neosupply-frontend';
}
