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

import { Home } from './home';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { ProductoService } from '../../services/producto';

describe('Home', () => {

  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [Home],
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
                categoria: 'SEGURIDAD',
                subcategoria: 'CAMARAS',
                marca: 'TP-Link',
                descripcion: 'Producto',
                precio: 1000,
                descuento: 0,
                stock: 5,
                urlImagen: 'img.jpg'
              },
              {
                id: 2,
                nombre: 'SD',
                categoria: 'ALMACENAMIENTO',
                subcategoria: 'TARJETAS_SD',
                marca: 'Kingston',
                descripcion: 'Producto',
                precio: 500,
                descuento: 0,
                stock: 3,
                urlImagen: 'img.jpg'
              }
            ])
          }
        }



      ]
    }).compileComponents();

    fixture =
      TestBed.createComponent(Home);

    component =
      fixture.componentInstance;

    await fixture.whenStable();

  });

  it('should create', () => {

    expect(component)
      .toBeTruthy();

  });

  it('debe iniciar con categoria SEGURIDAD', () => {

    expect(component.categoriaSeleccionada)
      .toBe('SEGURIDAD');

  });

  it('debe cambiar categoria al seleccionarCategoria', () => {

    component.seleccionarCategoria(
      'ALMACENAMIENTO'
    );

    expect(component.categoriaSeleccionada)
      .toBe('ALMACENAMIENTO');

  });

  it('debe limpiar subcategoria al cambiar categoria', () => {

    component.subcategoriaSeleccionada =
      'CAMARAS';

    component.seleccionarCategoria(
      'ALMACENAMIENTO'
    );

    expect(component.subcategoriaSeleccionada)
      .toBe('');

  });

  it('debe obtener subcategorias de la categoria actual', () => {

    component.categoriaSeleccionada =
      'SEGURIDAD';

    expect(
      component.obtenerSubcategorias()
    ).toEqual([
      'CAMARAS',
      'CAJAS_FUERTES'
    ]);

  });

  it('debe seleccionar una subcategoria', () => {

    component.seleccionarSubcategoria(
      'CAMARAS'
    );

    expect(component.subcategoriaSeleccionada)
      .toBe('CAMARAS');

  });

  it('debe mostrar productos filtrados cuando existe una subcategoria seleccionada', () => {

  component.subcategoriaSeleccionada =
    'CAMARAS';

  component.productosFiltrados = [
    {
      id: 1,
      nombre: 'Camara'
    } as any
  ];

  fixture.detectChanges();

  const html =
    fixture.nativeElement as HTMLElement;

  expect(html.textContent)
    .toContain('Camara');

  });

  it('debe mostrar la cantidad de productos filtrados', () => {

  component.subcategoriaSeleccionada =
    'CAMARAS';

  component.productosFiltrados = [
    {} as any,
    {} as any
  ];

  fixture.detectChanges();

  const html =
    fixture.nativeElement as HTMLElement;

  expect(html.textContent)
    .toContain('2 productos encontrados');

  });
  /*
   * FUTURAS PRUEBAS
   *
   * - cargar productos desde ProductoService
   * - filtrar productos por subcategoria
   * - validar lista productosFiltrados
   * - cubrir rama if(subcategoria)
   * - cubrir rama else
   */

});