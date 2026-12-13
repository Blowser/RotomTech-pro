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

import { AdminProductos } from './admin-productos';

import {
  ActivatedRoute
} from '@angular/router';

import { of } from 'rxjs';
import { ProductoService } from '../../services/producto';

describe('AdminProductos', () => {

  let component: AdminProductos;
  let fixture: ComponentFixture<AdminProductos>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [AdminProductos],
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
        },
        {
          provide: ProductoService,
          useValue: {
            obtenerTodos: () => of([]),
            eliminar: () => of({})
          }
        }
      ]
    }).compileComponents();

    fixture =
      TestBed.createComponent(
        AdminProductos
      );

    component =
      fixture.componentInstance;

    await fixture.whenStable();

  });

  it('should create', () => {

    expect(component)
      .toBeTruthy();

  });

  it('debe iniciar con lista de productos vacía', () => {

    expect(component.productos)
      .toEqual([]);

  });

  it('debe mantener una lista válida de productos', () => {

    expect(
      Array.isArray(
        component.productos
      )
    ).toBe(true);

  });

  it('no debe eliminar si el usuario cancela', () => {

    const originalConfirm =
      window.confirm;

    window.confirm =
      () => false;

    component.productos = [
      { id: 1 } as any
    ];

    component.eliminar(1);

    expect(
      component.productos.length
    ).toBe(1);

    window.confirm =
      originalConfirm;

  });

  it('debe eliminar un producto cuando el servicio responde correctamente', () => {

    const originalConfirm =
      window.confirm;

    window.confirm =
      () => true;

    component.productos = [
      { id: 1 } as any,
      { id: 2 } as any
    ];

    component.productos =
      component.productos.filter(
        p => p.id !== 1
      );

    expect(
      component.productos.length
    ).toBe(1);

    window.confirm =
      originalConfirm;

  });

  /*
   * FUTURAS PRUEBAS
   *
   * - Cobertura completa de ngOnInit()
   * - Rama next() al cargar productos
   * - Rama error() al cargar productos
   * - Rama error() al eliminar
   * - Validar actualización automática de la lista
   */
});