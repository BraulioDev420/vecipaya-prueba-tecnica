export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  precio: number;
  cantidadDisponible: number;
  activo: boolean;
}