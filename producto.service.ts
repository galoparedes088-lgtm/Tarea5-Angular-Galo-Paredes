import { Injectable } from '@angular/core';
import { Producto } from './producto.model';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private productos: Producto[] = [
    { id: 1, nombre: 'Producto Inicial', precio: 10.50, stock: 100, categoria: 'General' }
  ];

  // Procedimiento para llenar la tabla
  getProductos(): Producto[] {
    return this.productos;
  }

  // Procedimiento para insertar registros
  addProducto(producto: Producto): void {
    this.productos.push(producto);
  }
}