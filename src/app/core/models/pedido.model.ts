import { DetallePedido } from './detalle-pedido.model';

export enum EstadoPedido {
  PENDIENTE = 'Pendiente',
  EN_PREPARACION = 'En preparación',
  EN_CAMINO = 'En camino',
  ENTREGADO = 'Entregado',
  CANCELADO = 'Cancelado'
}
export interface Pedido {
  id: number;
  nombreCliente: string;
  direccion: string;
  detalles: DetallePedido[];
  total: number;
  fechaCreacion: Date;
  estado: EstadoPedido;
  inventarioDevuelto: boolean;
}