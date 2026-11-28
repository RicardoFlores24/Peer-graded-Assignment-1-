import { Component, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Producto {
  nombre: string;
  descripcion: string;
}

@Component({
  selector: 'app-lista-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-productos.component.html'
})
export class ListaProductosComponent {
  @HostBinding('class.d-block')
  mostrarComoBloque = true;

  productos: Producto[] = [
    { nombre: 'Laptop', descripcion: 'Computadora portatil' },
    { nombre: 'Mouse', descripcion: 'Mouse inalambrico' },
    { nombre: 'Teclado', descripcion: 'Teclado para computadora' }
  ];

  agregarProducto(nombre: string, descripcion: string): void {
    if (nombre.trim() === '' || descripcion.trim() === '') {
      return;
    }

    this.productos.push({
      nombre: nombre,
      descripcion: descripcion
    });
  }
}
