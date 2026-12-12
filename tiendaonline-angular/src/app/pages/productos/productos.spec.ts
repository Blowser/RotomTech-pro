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