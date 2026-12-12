import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductoDetalle } from './producto-detalle';
import { ActivatedRoute } from '@angular/router';

import {
  describe,
  beforeEach,
  it,
  expect
} from 'vitest';

describe('ProductoDetalle', () => {

  let component: ProductoDetalle;
  let fixture: ComponentFixture<ProductoDetalle>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [ProductoDetalle],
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
      TestBed.createComponent(ProductoDetalle);

    component =
      fixture.componentInstance;

    await fixture.whenStable();

  });

  it('should create', () => {

    expect(component)
      .toBeTruthy();

  });

  it('debe iniciar con producto undefined', () => {

    expect(component.producto)
      .toBeUndefined();

  });

  it('debe mantener producto undefined al iniciar sin datos válidos', () => {

    component.ngOnInit();

    expect(component.producto)
      .toBeUndefined();

  });
/*
 * FUTURAS PRUEBAS
 *
 * - ngOnInit() cargando un producto válido.
 * - validar asignación de producto en la respuesta exitosa.
 * - cubrir rama de error al obtener producto.
 * - validar comportamiento con ID inexistente.
 */
});