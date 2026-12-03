import { Injectable } from '@angular/core';
import { Producto } from '../models/producto.model';
import { AlmacenamientoService } from './almacenamiento.service';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private productos: Producto[] = [];
  private storageKey = 'productos';

  constructor(
    private almacenamientoService: AlmacenamientoService
  ) {
    this.cargarProductos();
  }

  obtenerProductos(): Producto[] {
    return [...this.productos];
  }

  obtenerProductoPorId(id: number): Producto | undefined {
    return this.productos.find(producto => producto.id === id);
  }

  crearProducto(producto: Omit<Producto, 'id'>): Producto {

    this.validarProducto(producto);

    const nuevoProducto: Producto = {
      id: this.generarId(),
      ...producto
    };

    this.productos.push(nuevoProducto);
    this.guardarProductos();

    return nuevoProducto;
  }

  actualizarProducto(producto: Producto): Producto {

    this.validarProducto(producto);

    const indice = this.productos.findIndex(
      p => p.id === producto.id
    );

    if (indice === -1) {
      throw new Error('Producto no encontrado');
    }

    this.productos[indice] = producto;

    this.guardarProductos();

    return producto;
  }

  eliminarProducto(id: number): boolean {

    const cantidadAntes = this.productos.length;

    this.productos = this.productos.filter(
      producto => producto.id !== id
    );

    const eliminado = cantidadAntes !== this.productos.length;

    if (eliminado) {
      this.guardarProductos();
    }

    return eliminado;
  }

  buscarProductos(nombre: string): Producto[] {

    if (!nombre.trim()) {
      return this.productos;
    }

    const texto = nombre.toLowerCase().trim();

    return this.productos.filter(producto =>
      producto.nombre.toLowerCase().includes(texto)
    );
  }

  private validarProducto(
    producto: Producto | Omit<Producto, 'id'>
  ): void {

    if (!producto.nombre.trim()) {
      throw new Error('El nombre es obligatorio');
    }

    if (producto.precio <= 0) {
      throw new Error('El precio debe ser mayor que cero');
    }

    if (
      !Number.isInteger(producto.cantidadDisponible) ||
      producto.cantidadDisponible < 0
    ) {
      throw new Error('La cantidad debe ser un entero mayor o igual a cero');
    }
  }

  private generarId(): number {

    if (this.productos.length === 0) {
      return 1;
    }

    return Math.max(
      ...this.productos.map(p => p.id)
    ) + 1;
  }

  private guardarProductos(): void {
    this.almacenamientoService.guardar(
      this.storageKey,
      this.productos
    );
  }

  private cargarProductos(): void {
    this.productos =
      this.almacenamientoService.obtener<Producto[]>(this.storageKey) ?? [];
  }
}