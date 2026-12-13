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

import { ProductoService } from '../../services/producto';
import { of } from 'rxjs';
import { Router } from '@angular/router';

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
          },
          
        },
        
        {
      provide: ProductoService,
      useValue: {
        crear: () => of({}),
        actualizar: () => of({}),
        obtenerPorId: () => of({})
      }
    },
        {
      provide: Router,
      useValue: {
        navigate: () => Promise.resolve(true)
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

  it('debe ejecutar crear cuando no está en modo edición', () => {

  let ejecutado =
    false;

  const mockService: any =
    TestBed.inject(
      ProductoService
    );

  mockService.crear = () => ({
    subscribe: ({ next }: any) => {

      ejecutado = true;

      next();

    }
  });

  component.modoEdicion = false;

  component.guardar();

  expect(ejecutado)
    .toBe(true);

  });
  
 /*
 * NIVEL 2 - MOCKS
 *
 *  Creación exitosa de producto.
 *
 * Pendientes:
 *
 * - activar modo edición cuando existe id.
 * - cargar producto desde ProductoService.
 * - cubrir rama if(id).
 * - cubrir rama next() al cargar producto.
 * - cubrir rama error() al cargar producto.
 *
 * - actualizar producto existente.
 * - error al actualizar producto.
 *
 * - mock de Router.navigate().
 * - mock de window.alert().
 *
 * Objetivo:
 * cubrir ramas de edición y actualización.
 */
});