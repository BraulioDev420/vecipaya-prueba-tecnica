
import { Injectable } from '@angular/core';
import { Pedido, EstadoPedido } from '../models/pedido.model';
import { DetallePedido } from '../models/detalle-pedido.model';
import { AlmacenamientoService } from './almacenamiento.service';
import { ProductoService } from './producto.service';

interface ProductoSeleccionado {
    idProducto: number;
    cantidad: number;
}

@Injectable({
    providedIn: 'root'
})
export class PedidoService {

    private pedidos: Pedido[] = [];
    private readonly storageKey = 'pedidos';

    constructor(
        private almacenamientoService: AlmacenamientoService,
        private productoService: ProductoService
    ) {
        this.cargarPedidos();
    }

    obtenerPedidos(): Pedido[] {
        return [...this.pedidos];
    }

    obtenerPedidoPorId(id: number): Pedido | undefined {
        return this.pedidos.find(pedido => pedido.id === id);
    }

    crearPedido(
        nombreCliente: string,
        direccion: string,
        productosSeleccionados: ProductoSeleccionado[]
    ): Pedido {

        if (!nombreCliente.trim()) {
            throw new Error('El nombre del cliente es obligatorio');
        }

        if (!direccion.trim()) {
            throw new Error('La dirección es obligatoria');
        }

        if (productosSeleccionados.length === 0) {
            throw new Error('El pedido debe tener al menos un producto');
        }


        const cantidadesPorProducto = new Map<number, number>();

        for (const seleccionado of productosSeleccionados) {
            if (
                !Number.isInteger(seleccionado.cantidad) ||
                seleccionado.cantidad <= 0
            ) {
                throw new Error('Las cantidades deben ser enteros mayores que cero');
            }

            const cantidadActual =
                cantidadesPorProducto.get(seleccionado.idProducto) ?? 0;

            cantidadesPorProducto.set(
                seleccionado.idProducto,
                cantidadActual + seleccionado.cantidad
            );
        }

        const detalles: DetallePedido[] = [];
        const productosParaActualizar = [];


        for (const [idProducto, cantidad] of cantidadesPorProducto) {
            const producto = this.productoService.obtenerProductoPorId(idProducto);

            if (!producto) {
                throw new Error(`No se encontró el producto con ID ${idProducto}`);
            }

            if (!producto.activo) {
                throw new Error(`El producto ${producto.nombre} está inactivo`);
            }

            if (cantidad > producto.cantidadDisponible) {
                throw new Error(`No hay suficiente inventario de ${producto.nombre}`);
            }

            const subtotal = producto.precio * cantidad;

            detalles.push({
                id: detalles.length + 1,
                idProducto: producto.id,
                nombreProducto: producto.nombre,
                precioUnitario: producto.precio,
                cantidad,
                subtotal
            });

            productosParaActualizar.push({
                ...producto,
                cantidadDisponible: producto.cantidadDisponible - cantidad
            });
        }


        for (const producto of productosParaActualizar) {
            this.productoService.actualizarProducto(producto);
        }

        const total = detalles.reduce(
            (acumulado, detalle) => acumulado + detalle.subtotal,
            0
        );

        const nuevoPedido: Pedido = {
            id: this.generarId(),
            nombreCliente: nombreCliente.trim(),
            direccion: direccion.trim(),
            detalles,
            total,
            fechaCreacion: new Date(),
            estado: EstadoPedido.PENDIENTE,
            inventarioDevuelto: false
        };

        this.pedidos.push(nuevoPedido);
        this.guardarPedidos();

        return nuevoPedido;
    }

    actualizarEstadoPedido(
        id: number,
        nuevoEstado: EstadoPedido
    ): Pedido {

        const pedido = this.obtenerPedidoPorId(id);

        if (!pedido) {
            throw new Error('Pedido no encontrado');
        }

        if (pedido.estado === EstadoPedido.ENTREGADO|| pedido.estado === EstadoPedido.CANCELADO) {
            throw new Error('Este pedido ya tiene un estado final');
        }


        if (
            nuevoEstado === EstadoPedido.CANCELADO &&
            (pedido.estado === EstadoPedido.PENDIENTE || pedido.estado === EstadoPedido.EN_PREPARACION) &&
            !pedido.inventarioDevuelto
        ) {
            for (const detalle of pedido.detalles) {
                const producto = this.productoService.obtenerProductoPorId(
                    detalle.idProducto
                );


                if (producto) {
                    this.productoService.actualizarProducto({
                        ...producto,
                        cantidadDisponible: producto.cantidadDisponible + detalle.cantidad
                    });
                }
            }

            pedido.inventarioDevuelto = true;
        }

        pedido.estado = nuevoEstado;

        this.guardarPedidos();

        return pedido;
    }

    private generarId(): number {
        if (this.pedidos.length === 0) {
            return 1;
        }

        return Math.max(
            ...this.pedidos.map(pedido => pedido.id)
        ) + 1;
    }

    private guardarPedidos(): void {
        this.almacenamientoService.guardar(
            this.storageKey,
            this.pedidos
        );
    }

    private cargarPedidos(): void {
        const pedidosGuardados =
            this.almacenamientoService.obtener<Pedido[]>(this.storageKey) ?? [];

        
        this.pedidos = pedidosGuardados.map(pedido => ({
            ...pedido,
            fechaCreacion: new Date(pedido.fechaCreacion)
        }));
    }
}
