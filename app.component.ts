import { Component } from '@angular/core';
import { ListaProductosComponent } from './lista-productos/lista-productos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaProductosComponent],
  template: `
    <div class="container py-4">
      <h1 class="text-center mb-4">Lista de productos</h1>
      <app-lista-productos></app-lista-productos>
    </div>
  `
})
export class AppComponent {
}
