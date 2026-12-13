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
                marca: 'TP',
                descripcion: 'Prueba',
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
                descripcion: 'Prueba',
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

  component.productos = [
  {
    id: 1,
    nombre: 'Camara',
    categoria: 'SEGURIDAD',
    subcategoria: 'CAMARAS',
    marca: 'TP',
    descripcion: 'Camara de prueba',
    precio: 1000,
    descuento: 0,
    stock: 10,
    urlImagen: 'img.jpg'
  } as any
  ];


  component.seleccionarSubcategoria(
    'CAMARAS'
  );

  fixture.detectChanges();

  expect(
    component.productosFiltrados.length
  ).toBe(1);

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

  component.seleccionarSubcategoria(
    'CAMARAS'
  );

  expect(
    component.productosFiltrados.length
  ).toBe(1);

  });

  it('debe generar productosFiltrados al seleccionar una subcategoria', () => {

  component.productos = [
    {
      id: 1,
      nombre: 'Camara',
      categoria: 'SEGURIDAD',
      subcategoria: 'CAMARAS'
    } as any
  ];

  component.seleccionarSubcategoria(
    'CAMARAS'
  );

  expect(
    component.productosFiltrados.length
  ).toBe(1);

  });

  it('debe guardar la subcategoria seleccionada', () => {

  component.seleccionarSubcategoria(
    'CAMARAS'
  );

  expect(
    component.subcategoriaSeleccionada
  ).toBe('CAMARAS');

  });

  it('debe mostrar descuento cuando el producto tiene oferta', () => {

  component.productos = [
    {
      id: 1,
      nombre: 'Camara',
      categoria: 'SEGURIDAD',
      subcategoria: 'CAMARAS',
      precio: 1000,
      descuento: 0.2,
      stock: 5,
      marca: 'TP',
      descripcion: 'Prueba',
      urlImagen: 'img.jpg'
    } as any
  ];

  component.seleccionarSubcategoria(
    'CAMARAS'
  );

  fixture.detectChanges();

  const html =
    fixture.nativeElement as HTMLElement;

  expect(html.textContent)
    .toContain('OFF');

  });

  it('debe mostrar precio normal cuando no existe descuento', () => {

  component.productos = [
    {
      id: 1,
      nombre: 'Camara',
      categoria: 'SEGURIDAD',
      subcategoria: 'CAMARAS',
      precio: 1000,
      descuento: 0,
      stock: 5,
      marca: 'TP',
      descripcion: 'Prueba',
      urlImagen: 'img.jpg'
    } as any
  ];

  component.seleccionarSubcategoria(
    'CAMARAS'
  );

  fixture.detectChanges();

  expect(
    component.productosFiltrados[0]
      .descuento
  ).toBe(0);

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