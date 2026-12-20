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

import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { Carrito } from './carrito';
import { CarritoService } from '../../services/carrito';
import { ProductoService } from '../../services/producto';

import { CarritoItem } from '../../models/carrito-item';
import { Producto } from '../../models/producto';

describe('Carrito', () => {

  let component: Carrito;
  let fixture: ComponentFixture<Carrito>;

  const itemMock: CarritoItem = {
    id: 1,
    usuarioId: 61,
    productoId: 22,
    cantidad: 2
  };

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

  const carritoServiceMock = {
    obtenerPorUsuario: vi.fn(),
    eliminar: vi.fn()
  };

  const productoServiceMock = {
    obtenerPorId: vi.fn()
  };

  beforeEach(async () => {

    sessionStorage.clear();
    vi.clearAllMocks();

    carritoServiceMock.obtenerPorUsuario.mockReturnValue(
      of([itemMock])
    );

    carritoServiceMock.eliminar.mockReturnValue(
      of(void 0)
    );

    productoServiceMock.obtenerPorId.mockReturnValue(
      of(productoMock)
    );

    await TestBed.configureTestingModule({
      imports: [Carrito],
      providers: [
        provideRouter([]),
        {
          provide: CarritoService,
          useValue: carritoServiceMock
        },
        {
          provide: ProductoService,
          useValue: productoServiceMock
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Carrito);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  // Sin sesión no se consulta el backend.
  it('debe solicitar inicio de sesión cuando no existe usuario', () => {

    fixture.detectChanges();

    expect(component.mensajeError)
      .toBe('Debes iniciar sesión para ver tu carrito.');

    expect(carritoServiceMock.obtenerPorUsuario)
      .not.toHaveBeenCalled();
  });

  // Obtiene los registros del carrito y sus datos de producto.
  it('debe cargar productos del usuario autenticado', () => {

    sessionStorage.setItem(
      'usuario',
      JSON.stringify({ id: 61 })
    );

    fixture.detectChanges();

    expect(carritoServiceMock.obtenerPorUsuario)
      .toHaveBeenCalledWith(61);

    expect(productoServiceMock.obtenerPorId)
      .toHaveBeenCalledWith(22);

    expect(component.productosCarrito.length)
      .toBe(1);

    expect(component.productosCarrito[0].producto.nombre)
      .toBe('Cámara de prueba');
  });

  // Considera descuento y cantidad.
  it('debe calcular correctamente el total del carrito', () => {

    component.productosCarrito = [
      {
        item: itemMock,
        producto: productoMock
      }
    ];

    // 10000 con 10% de descuento, multiplicado por 2.
    expect(component.obtenerTotal())
      .toBe(18000);
  });

  // Elimina el producto y vuelve a consultar el carrito.
  it('debe eliminar un producto del carrito', () => {

    sessionStorage.setItem(
      'usuario',
      JSON.stringify({ id: 61 })
    );

    fixture.detectChanges();

    component.eliminarProducto(22);

    expect(carritoServiceMock.eliminar)
      .toHaveBeenCalledWith(61, 22);

    expect(carritoServiceMock.obtenerPorUsuario)
      .toHaveBeenCalledTimes(2);
  });

});