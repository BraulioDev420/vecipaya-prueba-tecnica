import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Pedido, EstadoPedido } from '../../../../core/models/pedido.model';
import { PedidoService } from '../../../../core/services/pedido.service';

import { FormularioPedido } from '../../components/formulario-pedido/formulario-pedido';

@Component({
  selector: 'app-gestion-pedidos',
  standalone: true,
  imports: [
    CommonModule,
    FormularioPedido
  ],
  templateUrl: './gestion-pedidos.html',
  styleUrl: './gestion-pedidos.css'
})
export class GestionPedidos implements OnInit {


  mostrarModalProducto = false;
  pedidoSeleccionado?: Pedido;
  estados = EstadoPedido;
  pedidos: Pedido[] = [];
  get totalPendientes(): number {
    return this.pedidos.filter(
      pedido => pedido.estado === EstadoPedido.PENDIENTE
    ).length;
  }

  get totalEntregados(): number {
    return this.pedidos.filter(
      pedido => pedido.estado === EstadoPedido.ENTREGADO
    ).length;
  }

  constructor(
    private pedidoService: PedidoService
  ) { }

  ngOnInit(): void {
    this.cargarPedidos();
  }

  cargarPedidos(): void {
    this.pedidos = this.pedidoService.obtenerPedidos();
  }

  actualizarEstado(id: number, estado: Pedido['estado']): void {
    try {
      this.pedidoService.actualizarEstadoPedido(id, estado);
      this.cargarPedidos();
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'No se pudo actualizar el pedido'
      );
    }
  }
  verDetalle(pedido: Pedido): void {
    this.pedidoSeleccionado = pedido;
  }
  abrirModalProducto(): void {
    this.mostrarModalProducto = true;
  }

  cerrarModalProducto(): void {
    this.mostrarModalProducto = false;
  }

}
