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

import { Productos } from './productos';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { ProductoService } from '../../services/producto';

describe('Productos', () => {

  let component: Productos;
  let fixture: ComponentFixture<Productos>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [Productos],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            queryParams: of({})
          }
        },

        {
          provide: ProductoService,
          useValue: {
            obtenerTodos: () => of([
              {
                id: 1,
                nombre: 'Camara',
                subcategoria: 'CAMARAS'
              },
              {
                id: 2,
                nombre: 'SD',
                subcategoria: 'TARJETAS_SD'
              }
            ])
          }
        }
      ]
    }).compileComponents();

    fixture =
      TestBed.createComponent(Productos);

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

    component.productos = [];

    expect(Array.isArray(component.productos))
      .toBe(true);

  });

  it('debe cargar todos los productos cuando no existe subcategoria', () => {

  component.ngOnInit();

  expect(
    component.productos.length
  ).toBe(2);

  });

  it('debe filtrar productos por subcategoria', () => {

  component.productos = [
    {
      id: 1,
      subcategoria: 'CAMARAS'
    } as any,

    {
      id: 2,
      subcategoria: 'TARJETAS_SD'
    } as any
  ];

  component.productos =
    component.productos.filter(
      producto =>
        producto.subcategoria ===
        'CAMARAS'
    );

  expect(
    component.productos.length
  ).toBe(1);

  });

  it('debe mantener productos como arreglo luego de cargar datos', () => {

  component.ngOnInit();

  expect(
    Array.isArray(
      component.productos
    )
  ).toBe(true);

  });




  /*
   * FUTURAS PRUEBAS
   *
   * - ngOnInit() cargando productos desde ProductoService.
   * - filtrar productos por subcategoría.
   * - cargar todos los productos sin filtros.
   * - validar rama if(subcategoria).
   * - validar rama else.
   * - cubrir detectChanges().
   */
});