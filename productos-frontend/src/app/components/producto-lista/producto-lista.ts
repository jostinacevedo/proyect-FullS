import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { ProductoDTO } from '../../models/producto.model';

@Component({
  selector: 'app-producto-lista',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './producto-lista.html'
})
export class ProductoListaComponent implements OnInit {
  productos: ProductoDTO[] = [];

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.obtenerListaProductos();
  }

  obtenerListaProductos(): void {
    this.productoService.getProductos().subscribe({
      next: (data: ProductoDTO[]) => this.productos = data,
      error: (err: any) => console.error("Error al conectar con el Backend:", err)
    });
  }

  eliminarProducto(id?: number): void {
    if (id && confirm('¿Desea eliminar este producto de forma permanente?')) {
      this.productoService.deleteProducto(id).subscribe({
        next: () => {
          alert('Producto eliminado con éxito.');
          this.obtenerListaProductos();
        },
        error: (err: any) => alert('Error al intentar eliminar el producto.')
      });
    }
  }
}