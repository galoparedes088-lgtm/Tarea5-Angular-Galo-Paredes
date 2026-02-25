import { Component, OnInit } from '@angular/core';
import { ProductoService } from './producto.service';
import { Producto } from './producto.model';

@Component({
  selector: 'app-producto',
  templateUrl: './producto.component.html'
})
export class ProductoComponent implements OnInit {
  misProductos: Producto[] = [];
  nuevo: Producto = { id: 0, nombre: '', precio: 0, stock: 0, categoria: '' };

  constructor(private service: ProductoService) {}

  ngOnInit(): void {
    this.misProductos = this.service.getProductos();
  }

  // Acción para insertar el registro
  guardarProducto(): void {
    if(this.nuevo.nombre !== '') {
      this.service.addProducto({...this.nuevo});
      this.nuevo = { id: 0, nombre: '', precio: 0, stock: 0, categoria: '' };
    }
  }
}