import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto';
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css'
})
export class ProductoDetalle implements OnInit {

  producto?: Producto;

  mensajeCarrito = '';
  agregando = false;

  constructor(
    private route: ActivatedRoute,
    private productoService: ProductoService,
    private carritoService: CarritoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    console.log('ID DETALLE:', id);

    this.productoService
      .obtenerPorId(id)
      .subscribe({

        next: (producto) => {

          console.log('PRODUCTO DETALLE:', producto);

          this.producto = producto;
          this.cdr.detectChanges();

        },

        error: (error) => {

          console.error(
            'Error al obtener producto',
            error
          );

        }

      });
  }

  agregarAlCarrito(): void {

    if (!this.producto || this.agregando) {
      return;
    }

    const usuarioGuardado = sessionStorage.getItem('usuario');

    if (!usuarioGuardado) {
      this.mensajeCarrito =
        'Debes iniciar sesión para agregar productos.';
      this.cdr.detectChanges();
      return;
    }

    let usuarioId: number;

    try {

      const usuario = JSON.parse(usuarioGuardado);
      usuarioId = Number(usuario.id);

      if (!Number.isSafeInteger(usuarioId) || usuarioId <= 0) {
        throw new Error('ID inválido');
      }

    } catch {

      this.mensajeCarrito =
        'No se pudo identificar al usuario.';

      this.cdr.detectChanges();
      return;
    }

    this.agregando = true;
    this.mensajeCarrito = '';

    this.carritoService.agregar({
      usuarioId,
      productoId: this.producto.id,
      cantidad: 1
    }).subscribe({

      next: () => {

        this.mensajeCarrito =
          `${this.producto?.nombre} agregado al carrito.`;

        this.agregando = false;
        this.cdr.detectChanges();
      },

      error: () => {

        this.mensajeCarrito =
          'No se pudo agregar el producto al carrito.';

        this.agregando = false;
        this.cdr.detectChanges();
      }

    });
  }
}