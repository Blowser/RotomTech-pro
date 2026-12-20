import {
  Component,
  ChangeDetectorRef
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

import { ProductoService } from '../../services/producto';
import { CarritoService } from '../../services/carrito';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  categoriaSeleccionada = 'SEGURIDAD';
  subcategoriaSeleccionada = '';

  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];

  mensajeCarrito = '';
  agregandoProductoId: number | null = null;

  subcategorias: Record<string, string[]> = {

    SEGURIDAD: [
      'CAMARAS',
      'CAJAS_FUERTES'
    ],

    ALMACENAMIENTO: [
      'PENDRIVES',
      'TARJETAS_SD'
    ],

    HOGAR_INTELIGENTE: [
      'SENSORES',
      'PURIFICADORES',
      'IOT'
    ],

    ELECTRODOMESTICOS: [
      'COCINA',
      'BAÑO',
      'JARDIN'
    ]

  };

  constructor(
    private productoService: ProductoService,
    private carritoService: CarritoService,
    private cdr: ChangeDetectorRef
  ) {

    this.productoService
      .obtenerTodos()
      .subscribe((data: Producto[]) => {

        console.log('PRODUCTOS:', data);

        if (data.length > 0) {
          console.log('ID PRODUCTO:', data[0].id);
        }

        this.productos = data;
        this.cdr.detectChanges();

      });

  }

  seleccionarCategoria(categoria: string): void {

    this.categoriaSeleccionada = categoria;
    this.subcategoriaSeleccionada = '';
    this.productosFiltrados = [];

  }

  seleccionarSubcategoria(subcategoria: string): void {

    this.subcategoriaSeleccionada = subcategoria;

    this.productosFiltrados = this.productos.filter(
      (producto: Producto) =>
        producto.subcategoria === subcategoria
    );

  }

  obtenerSubcategorias(): string[] {

    return (
      this.subcategorias[
        this.categoriaSeleccionada
      ] || []
    );

  }

  agregarAlCarrito(producto: Producto): void {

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
        this.cdr.detectChanges();

      },

      error: () => {

        this.mensajeCarrito =
          'No se pudo agregar el producto al carrito.';

        this.agregandoProductoId = null;
        this.cdr.detectChanges();

      }

    });

  }

}