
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
import { provideRouter } from '@angular/router';
import { Subject, of } from 'rxjs';

import { ProductoService } from '../../services/producto';
import { CarritoService } from '../../services/carrito';
import { Producto } from '../../models/producto';

describe('Home', () => {

  let component: Home;
  let fixture: ComponentFixture<Home>;
  let productosSubject: Subject<Producto[]>;

  const productosMock: Producto[] = [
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
  ];

  beforeEach(async () => {

    productosSubject = new Subject<Producto[]>();

    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideRouter([]),
        {
          provide: ProductoService,
          useValue: {
            obtenerTodos: () => productosSubject.asObservable()
          }
        },
        {
          provide: CarritoService,
          useValue: {
            agregar: () => of({
              id: 1,
              usuarioId: 1,
              productoId: 1,
              cantidad: 1
            })
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;

    // Inicializa la vista antes de emitir productos.
    fixture.detectChanges();

    // Simula la respuesta del servicio después de crear el componente.
    productosSubject.next(productosMock);

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debe iniciar con categoria SEGURIDAD', () => {
    expect(component.categoriaSeleccionada).toBe('SEGURIDAD');
  });

  it('debe cambiar categoria al seleccionarCategoria', () => {

    component.seleccionarCategoria('ALMACENAMIENTO');

    expect(component.categoriaSeleccionada)
      .toBe('ALMACENAMIENTO');
  });

  it('debe limpiar subcategoria al cambiar categoria', () => {

    component.subcategoriaSeleccionada = 'CAMARAS';

    component.seleccionarCategoria('ALMACENAMIENTO');

    expect(component.subcategoriaSeleccionada)
      .toBe('');
  });

  it('debe obtener subcategorias de la categoria actual', () => {

    component.categoriaSeleccionada = 'SEGURIDAD';

    expect(component.obtenerSubcategorias()).toEqual([
      'CAMARAS',
      'CAJAS_FUERTES'
    ]);
  });

  it('debe seleccionar una subcategoria', () => {

    component.seleccionarSubcategoria('CAMARAS');

    expect(component.subcategoriaSeleccionada)
      .toBe('CAMARAS');
  });

  it('debe mostrar productos filtrados cuando existe una subcategoria seleccionada', () => {

    component.productos = [
      {
        ...productosMock[0],
        descripcion: 'Camara de prueba',
        stock: 10
      }
    ];

    component.seleccionarSubcategoria('CAMARAS');

    fixture.detectChanges();

    expect(component.productosFiltrados.length)
      .toBe(1);
  });

  it('debe filtrar productos por subcategoria', () => {

    component.productos = productosMock;

    component.seleccionarSubcategoria('CAMARAS');

    expect(component.productosFiltrados.length)
      .toBe(1);

    expect(component.productosFiltrados[0].subcategoria)
      .toBe('CAMARAS');
  });

  it('debe guardar la subcategoria seleccionada', () => {

    component.seleccionarSubcategoria('CAMARAS');

    expect(component.subcategoriaSeleccionada)
      .toBe('CAMARAS');
  });

  it('debe mostrar precio normal cuando no existe descuento', () => {

    component.productos = [productosMock[0]];

    component.seleccionarSubcategoria('CAMARAS');

    fixture.detectChanges();

    expect(component.productosFiltrados[0].descuento)
      .toBe(0);
  });

  it('debe mostrar el nombre de la subcategoria seleccionada', () => {

    component.subcategoriaSeleccionada = 'CAMARAS';
    component.productosFiltrados = [productosMock[0]];

    fixture.detectChanges();

    const html = fixture.nativeElement as HTMLElement;

    expect(html.textContent)
      .toContain('CAMARAS');
  });

  /*
   * FUTURAS PRUEBAS
   *
   * - validar errores de carga de productos
   * - comprobar agregar al carrito con usuario autenticado
   * - comprobar rechazo cuando no existe sesión
   */
});