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

import { ProductoService } from '../../services/producto';
import { CarritoService } from '../../services/carrito';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {

  productos: Producto[] = [];

  mensajeCarrito = '';
  agregandoProductoId: number | null = null;

  constructor(
    private productoService: ProductoService,
    private carritoService: CarritoService,
    private cd: ChangeDetectorRef,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.route.queryParams.subscribe(params => {

      const subcategoria = params['subcategoria'];

      this.productoService.obtenerTodos()
        .subscribe((data: Producto[]) => {

          if (subcategoria) {

            this.productos = data.filter(
              (producto: Producto) =>
                producto.subcategoria === subcategoria
            );

          } else {

            this.productos = data;

          }

          console.log('SUBCATEGORIA:', subcategoria);
          console.log('PRODUCTOS:', this.productos);

          this.cd.detectChanges();

        });

    });

  }

  agregarAlCarrito(producto: Producto): void {

    const usuarioGuardado = sessionStorage.getItem('usuario');

    if (!usuarioGuardado) {
      this.mensajeCarrito = 'Debes iniciar sesión para agregar productos.';
      this.cd.detectChanges();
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
      this.mensajeCarrito = 'No se pudo identificar al usuario.';
      this.cd.detectChanges();
      return;
    }

    this.agregandoProductoId = producto.id;
    this.mensajeCarrito = '';

    this.carritoService.agregar({
      usuarioId,
      productoId: producto.id,
      cantidad: 1
    }).subscribe({

      next: () => {
        this.mensajeCarrito =
          `${producto.nombre} agregado al carrito.`;

        this.agregandoProductoId = null;
        this.cd.detectChanges();
      },

      error: () => {
        this.mensajeCarrito =
          'No se pudo agregar el producto al carrito.';

        this.agregandoProductoId = null;
        this.cd.detectChanges();
      }

    });
  }
}