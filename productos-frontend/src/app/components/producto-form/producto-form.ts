import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { ProductoDTO } from '../../models/producto.model';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './producto-form.html'
})
export class ProductoFormComponent implements OnInit {
  productoForm!: FormGroup;
  id?: number;

  constructor(
    private fb: FormBuilder,
    private productoService: ProductoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.productoForm = this.fb.group({
      codigo: ['', Validators.required],
      nombre: ['', Validators.required],
      descripcion: [''],
      precio: [0, [Validators.required, Validators.min(0)]],
      cantidad: [0, [Validators.required, Validators.min(0)]],
      estado: [true]
    });

    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) {
      this.productoService.getProducto(this.id).subscribe({
        next: (producto: ProductoDTO) => this.productoForm.patchValue(producto),
        error: (err: any) => alert('Error al cargar la información del producto.')
      });
    }
  }

  procesarFormulario(): void {
    if (this.productoForm.invalid) return;
    const datosFormulario: ProductoDTO = this.productoForm.value;

    if (this.id) {
      this.productoService.updateProducto(this.id, datosFormulario).subscribe({
        next: () => {
          alert('Cambios guardados con éxito.');
          this.router.navigate(['/']);
        },
        error: (err: any) => alert("Error del Servidor: " + err.error)
      });
    } else {
      this.productoService.createProducto(datosFormulario).subscribe({
        next: () => {
          alert('Producto registrado con éxito.');
          this.router.navigate(['/']);
        },
        error: (err: any) => alert("Error del Servidor: " + err.error)
      });
    }
  }
}