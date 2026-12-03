
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Producto } from '../../../../core/models/producto.model';

@Component({
  selector: 'app-formulario-producto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario-producto.html',
  styleUrl: './formulario-producto.css'
})
export class FormularioProducto {

  @Input() producto: Producto | null = null;

  @Output() guardar = new EventEmitter<Omit<Producto, 'id'>>();
  @Output() cancelar = new EventEmitter<void>();

  datosProducto: Omit<Producto, 'id'> = this.obtenerFormularioVacio();

  ngOnInit(): void {
    if (this.producto) {
      this.datosProducto = {
        nombre: this.producto.nombre,
        descripcion: this.producto.descripcion,
        categoria: this.producto.categoria,
        precio: this.producto.precio,
        cantidadDisponible: this.producto.cantidadDisponible,
        activo: this.producto.activo
      };
    }
  }

  private obtenerFormularioVacio(): Omit<Producto, 'id'> {
    return {
      nombre: '',
      descripcion: '',
      categoria: '',
      precio: 0,
      cantidadDisponible: 0,
      activo: true
    };
  }

  guardarFormulario(): void {
    this.guardar.emit({
      ...this.datosProducto,
      nombre: this.datosProducto.nombre.trim(),
      descripcion: this.datosProducto.descripcion.trim(),
      categoria: this.datosProducto.categoria.trim()
    });
  }

  cancelarFormulario(): void {
    this.cancelar.emit();
  }
}
