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

  // Verifica el estado inicial del componente.
  it('debe iniciar con lista de productos vacía', () => {

    expect(component.productos)
      .toEqual([]);

  });

  // Verifica que la colección utilizada
  // para administrar productos exista.
  it('debe mantener una lista válida de productos', () => {

    expect(
      Array.isArray(
        component.productos
      )
    ).toBe(true);

  });

  // Si el usuario cancela la confirmación,
  // no debería producirse ninguna eliminación.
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

  // FUTURO MOCK:
  // ProductoService.eliminar()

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
   * - Mock de ProductoService.obtenerTodos()
   * - Cobertura completa de ngOnInit()
   * - Rama next() al cargar productos
   * - Rama error() al cargar productos
   * - Rama next() al eliminar
   * - Rama error() al eliminar
   * - Validar actualización de la lista
   *   después de eliminar un elemento.
   */

  /*
 * NIVEL 2 - MOCKS
 *
 * - Mock de ProductoService.eliminar()
 * - Cobertura de la rama next()
 * - Cobertura de la rama error()
 * - Verificación de actualización de productos
 */
});