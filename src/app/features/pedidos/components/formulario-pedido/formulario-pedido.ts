import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Producto } from '../../../../core/models/producto.model';
import { ProductoService } from '../../../../core/services/producto.service';
import { PedidoService } from '../../../../core/services/pedido.service';
import { Output, EventEmitter } from '@angular/core';

interface ProductoSeleccionado {
  idProducto: number;
  cantidad: number;
}

@Component({
  selector: 'app-formulario-pedido',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './formulario-pedido.html',
  styleUrl: './formulario-pedido.css'
})
export class FormularioPedido implements OnInit {
@Output()
pedidoCreado = new EventEmitter<void>();

  productos: Producto[] = [];

  nombreCliente = '';
  direccion = '';

  idProductoSeleccionado = 0;
  cantidadSeleccionada = 1;

  productosSeleccionados: ProductoSeleccionado[] = [];

  constructor(
    private productoService: ProductoService,
    private pedidoService: PedidoService
  ) {}

  ngOnInit(): void {
    this.productos = this.productoService.obtenerProductos();
  }

  agregarProducto(): void {

    if (this.idProductoSeleccionado === 0) {
      alert('Seleccione un producto');
      return;
    }

    if (this.cantidadSeleccionada <= 0) {
      alert('La cantidad debe ser mayor que cero');
      return;
    }

    this.productosSeleccionados.push({
      idProducto: this.idProductoSeleccionado,
      cantidad: this.cantidadSeleccionada
    });

    this.idProductoSeleccionado = 0;
    this.cantidadSeleccionada = 1;
    console.log(this.idProductoSeleccionado);
console.log(typeof this.idProductoSeleccionado);
  }

  eliminarProducto(indice: number): void {
    this.productosSeleccionados.splice(indice, 1);
  }

  obtenerNombreProducto(idProducto: number): string {

    const producto =
      this.productoService.obtenerProductoPorId(idProducto);

    return producto?.nombre ?? 'Producto no encontrado';
  }

  crearPedido(): void {

    try {

      this.pedidoService.crearPedido(
        this.nombreCliente,
        this.direccion,
        this.productosSeleccionados
      );
      this.pedidoCreado.emit();
      alert('Pedido creado correctamente');

      this.nombreCliente = '';
      this.direccion = '';

      this.idProductoSeleccionado = 0;
      this.cantidadSeleccionada = 1;

      this.productosSeleccionados = [];

    } catch (error) {

      alert(
        error instanceof Error
          ? error.message
          : 'No se pudo crear el pedido'
      );

    }
  }
  obtenerTotal(): number {

  let total = 0;

  for (const item of this.productosSeleccionados) {

    const producto =
      this.productoService.obtenerProductoPorId(
        item.idProducto
      );

    if (producto) {
      total += producto.precio * item.cantidad;
    }
  }

  return total;
}
}