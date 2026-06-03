import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html', // 👈 Verificamos que coincida el nombre
  styleUrls: ['./app.component.scss']  // 👈 Verificamos que coincida el nombre
})
export class AppComponent {
  title = 'productos-frontend';
}