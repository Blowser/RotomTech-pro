import {
  describe,
  beforeEach,
  it,
  expect
} from 'vitest';

import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { AdminProductoForm } from './admin-producto-form';

import {
  ActivatedRoute
} from '@angular/router';

describe('AdminProductoForm', () => {

  let component: AdminProductoForm;
  let fixture: ComponentFixture<AdminProductoForm>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [AdminProductoForm],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => null
              }
            }
          }
        }
      ]
    }).compileComponents();

    fixture =
      TestBed.createComponent(
        AdminProductoForm
      );

    component =
      fixture.componentInstance;

    await fixture.whenStable();

  });

  it('should create', () => {

    expect(component)
      .toBeTruthy();

  });

  // Estado inicial del formulario.
  it('debe iniciar en modo creación', () => {

    expect(component.modoEdicion)
      .toBe(false);

  });

  // El identificador debe comenzar en cero.
  it('debe iniciar con productoId en cero', () => {

    expect(component.productoId)
      .toBe(0);

  });

  // Verificamos valores iniciales del modelo.
  it('debe iniciar con nombre vacío', () => {

    expect(component.producto.nombre)
      .toBe('');

  });

  it('debe iniciar con precio en cero', () => {

    expect(component.producto.precio)
      .toBe(0);

  });

  it('debe iniciar con stock en cero', () => {

    expect(component.producto.stock)
      .toBe(0);

  });

  it('debe iniciar con descripción vacía', () => {

  expect(component.producto.descripcion)
    .toBe('');

  });

  it('debe iniciar con categoría vacía', () => {

  expect(component.producto.categoria)
    .toBe('');

  });

  it('debe permanecer en modo creación por defecto', () => {

    expect(component.modoEdicion)
      .toBe(false);

  });

  
  /*
   * FUTURAS PRUEBAS
   *
   * - activar modo edición cuando existe id.
   * - cargar producto desde ProductoService.
   * - cubrir rama if(id).
   * - cubrir rama next() al cargar producto.
   * - cubrir rama error() al cargar producto.
   * - guardar producto nuevo.
   * - actualizar producto existente.
   * - cubrir navegación a /admin/productos.
   * - cubrir alert() de éxito.
   */
});