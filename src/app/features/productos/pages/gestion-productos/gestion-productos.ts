
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Producto } from '../../../../core/models/producto.model';
import { ProductoService } from '../../../../core/services/producto.service';
import { FormularioProducto } from '../../components/formulario-producto/formulario-producto';

@Component({
  selector: 'app-gestion-productos',
  standalone: true,
  imports: [CommonModule, FormsModule, FormularioProducto],
  templateUrl: './gestion-productos.html',
  styleUrl: './gestion-productos.css'
})
export class GestionProductos implements OnInit {

  productos: Producto[] = [];
  textoBusqueda: string = '';

  mostrarFormulario: boolean = false;
  productoSeleccionado: Producto | null = null;
  mensajeError: string = '';

  constructor(
    private productoService: ProductoService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productos = this.productoService.obtenerProductos();
  }

  buscarProductos(): void {
    this.productos = this.productoService.buscarProductos(
      this.textoBusqueda
    );
  }

  abrirFormularioNuevo(): void {
    this.productoSeleccionado = null;
    this.mensajeError = '';
    this.mostrarFormulario = true;
  }

  editarProducto(producto: Producto): void {
    this.productoSeleccionado = { ...producto };
    this.mensajeError = '';
    this.mostrarFormulario = true;
  }

  guardarProducto(datos: Omit<Producto, 'id'>): void {
    try {
      if (this.productoSeleccionado) {
        this.productoService.actualizarProducto({
          ...datos,
          id: this.productoSeleccionado.id
        });
      } else {
        this.productoService.crearProducto(datos);
      }

      this.cargarProductos();
      this.cerrarFormulario();

    } catch (error) {
      this.mensajeError = error instanceof Error
        ? error.message
        : 'Ocurrió un error al guardar el producto';
    }
  }

  cerrarFormulario(): void {
    this.mostrarFormulario = false;
    this.productoSeleccionado = null;
    this.mensajeError = '';
  }

  eliminarProducto(id: number): void {
    const confirmar = confirm(
      '¿Estás seguro de que deseas eliminar este producto?'
    );

    if (!confirmar) {
      return;
    }

    this.productoService.eliminarProducto(id);
    this.cargarProductos();
  }
}
