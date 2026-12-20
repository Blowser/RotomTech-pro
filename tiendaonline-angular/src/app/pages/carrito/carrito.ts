import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { CarritoService } from '../../services/carrito';
import { ProductoService } from '../../services/producto';

import { CarritoItem } from '../../models/carrito-item';
import { Producto } from '../../models/producto';

interface CarritoProducto {
  item: CarritoItem;
  producto: Producto;
}

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class Carrito implements OnInit {

  productosCarrito: CarritoProducto[] = [];

  cargando = true;
  mensajeError = '';
  usuarioId: number | null = null;

  constructor(
    private carritoService: CarritoService,
    private productoService: ProductoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const usuarioGuardado = sessionStorage.getItem('usuario');

    if (!usuarioGuardado) {
      this.mensajeError = 'Debes iniciar sesión para ver tu carrito.';
      this.cargando = false;
      return;
    }

    try {
      const usuario = JSON.parse(usuarioGuardado);
      const id = Number(usuario.id);

      if (!Number.isSafeInteger(id) || id <= 0) {
        throw new Error('ID de usuario inválido');
      }

      this.usuarioId = id;
      this.cargarCarrito();

    } catch {
      this.mensajeError = 'No se pudo identificar al usuario.';
      this.cargando = false;
    }
  }

  cargarCarrito(): void {

    if (this.usuarioId === null) return;

    this.cargando = true;
    this.mensajeError = '';

    this.carritoService
      .obtenerPorUsuario(this.usuarioId)
      .subscribe({

        next: (items: CarritoItem[]) => {

          if (items.length === 0) {
            this.productosCarrito = [];
            this.cargando = false;
            this.cdr.detectChanges();
            return;
          }

          const consultas = items.map(item =>
            this.productoService.obtenerPorId(item.productoId).pipe(
              catchError(error => {
                console.error('Error al cargar producto', error);
                return of(null);
              })
            )
          );

          forkJoin(consultas).subscribe({

            next: productos => {

              this.productosCarrito = items
                .map((item, index) => ({
                  item,
                  producto: productos[index]
                }))
                .filter(
                  (registro): registro is CarritoProducto =>
                    registro.producto !== null
                );

              if (this.productosCarrito.length !== items.length) {
                this.mensajeError =
                  'Algunos productos no pudieron cargarse.';
              }

              this.cargando = false;
              this.cdr.detectChanges();
            },

            error: () => {
              this.mensajeError = 'Error al cargar los productos.';
              this.cargando = false;
              this.cdr.detectChanges();
            }

          });
        },

        error: () => {
          this.mensajeError = 'No se pudo consultar el carrito.';
          this.cargando = false;
          this.cdr.detectChanges();
        }

      });
  }

  eliminarProducto(productoId: number): void {

    if (this.usuarioId === null) return;

    this.carritoService
      .eliminar(this.usuarioId, productoId)
      .subscribe({

        next: () => {
          this.cargarCarrito();
        },

        error: () => {
          this.mensajeError = 'No se pudo eliminar el producto.';
          this.cdr.detectChanges();
        }

      });
  }

  obtenerPrecio(producto: Producto): number {
    return producto.precio * (1 - producto.descuento);
  }

  obtenerTotal(): number {

    return this.productosCarrito.reduce(
      (total, registro) =>
        total +
        this.obtenerPrecio(registro.producto) *
        registro.item.cantidad,
      0
    );
  }
}