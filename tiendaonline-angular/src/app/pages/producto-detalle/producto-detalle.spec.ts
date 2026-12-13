import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductoDetalle } from './producto-detalle';
import { ActivatedRoute } from '@angular/router';

import {
  describe,
  beforeEach,
  it,
  expect
} from 'vitest';

import { of } from 'rxjs';
import { ProductoService } from '../../services/producto';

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
                get: () => '1'
              }
            }
          }
        },
        {
          provide: ProductoService,
          useValue: {
            obtenerPorId: () =>
              of({
                id: 1,
                nombre: 'Camara',
                categoria: 'SEGURIDAD',
                marca: 'TP-Link',
                descripcion: 'Producto de prueba',
                subcategoria: 'CAMARAS',
                precio: 1000,
                descuento: 0,
                stock: 5,
                urlImagen: 'img.jpg'
              })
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

  it('debe cargar un producto cuando existe un id válido', () => {

  component.ngOnInit();

  expect(
    component.producto?.id
  ).toBe(1);

  });

  it('debe asignar correctamente el nombre del producto', () => {

  component.ngOnInit();

  expect(
    component.producto?.nombre
  ).toBe('Camara');

  });

  it('debe asignar correctamente la categoría del producto', () => {

  component.ngOnInit();

  expect(
    component.producto?.categoria
  ).toBe('SEGURIDAD');

  });

/*
 * FUTURAS PRUEBAS
 *  Listo:
 * 
 *  ngOnInit() cargando un producto válido.
 *  validación de asignación de datos.
 *
 * Pendientes:
 *
 * - cubrir rama error() al obtener producto.
 * - validar comportamiento con ID inexistente.
 * - cubrir detectChanges().
 */
});