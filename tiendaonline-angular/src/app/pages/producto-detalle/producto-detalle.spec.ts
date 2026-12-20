import {
  describe,
  beforeEach,
  afterEach,
  it,
  expect,
  vi
} from 'vitest';

import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  ActivatedRoute,
  provideRouter,
  convertToParamMap
} from '@angular/router';

import { Subject, of } from 'rxjs';

import { ProductoDetalle } from './producto-detalle';
import { ProductoService } from '../../services/producto';
import { CarritoService } from '../../services/carrito';
import { Producto } from '../../models/producto';

describe('ProductoDetalle', () => {

  let component: ProductoDetalle;
  let fixture: ComponentFixture<ProductoDetalle>;
  let productoSubject: Subject<Producto>;

  const productoMock: Producto = {
    id: 22,
    nombre: 'Cámara de prueba',
    descripcion: 'Producto de prueba',
    precio: 10000,
    descuento: 0.1,
    stock: 5,
    categoria: 'SEGURIDAD',
    subcategoria: 'CAMARAS',
    urlImagen: 'imagen.jpg',
    marca: 'RotomTech'
  };

  const productoServiceMock = {
    obtenerPorId: vi.fn()
  };

  const carritoServiceMock = {
    agregar: vi.fn()
  };

  beforeEach(async () => {

    sessionStorage.clear();
    vi.clearAllMocks();

    productoSubject = new Subject<Producto>();

    productoServiceMock.obtenerPorId.mockReturnValue(
      productoSubject.asObservable()
    );

    carritoServiceMock.agregar.mockReturnValue(
      of({
        id: 1,
        usuarioId: 61,
        productoId: 22,
        cantidad: 1
      })
    );

    await TestBed.configureTestingModule({
      imports: [ProductoDetalle],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ id: '22' })
            }
          }
        },
        {
          provide: ProductoService,
          useValue: productoServiceMock
        },
        {
          provide: CarritoService,
          useValue: carritoServiceMock
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductoDetalle);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  // Comprueba que el detalle consulte el producto de la ruta.
  it('debe cargar el producto según su ID', () => {

    expect(productoServiceMock.obtenerPorId)
      .toHaveBeenCalledWith(22);

    productoSubject.next(productoMock);

    expect(component.producto?.nombre)
      .toBe('Cámara de prueba');
  });

  // Sin sesión no se debe enviar nada al carrito.
  it('debe solicitar inicio de sesión cuando no existe usuario', () => {

    productoSubject.next(productoMock);

    component.agregarAlCarrito();

    expect(component.mensajeCarrito)
      .toBe('Debes iniciar sesión para agregar productos.');

    expect(carritoServiceMock.agregar)
      .not.toHaveBeenCalled();
  });

  // Comprueba el POST con el usuario y producto correctos.
  it('debe agregar el producto al carrito con usuario autenticado', () => {

    productoSubject.next(productoMock);

    sessionStorage.setItem(
      'usuario',
      JSON.stringify({ id: 61 })
    );

    component.agregarAlCarrito();

    expect(carritoServiceMock.agregar)
      .toHaveBeenCalledWith({
        usuarioId: 61,
        productoId: 22,
        cantidad: 1
      });

    expect(component.mensajeCarrito)
      .toBe('Cámara de prueba agregado al carrito.');
  });

});