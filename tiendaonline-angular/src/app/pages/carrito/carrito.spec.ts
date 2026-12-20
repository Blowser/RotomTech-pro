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
import { of, throwError } from 'rxjs';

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
    vi.resetAllMocks();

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

  // No permite consultar el carrito sin sesión.
  it('debe solicitar inicio de sesión cuando no existe usuario', () => {
    fixture.detectChanges();

    expect(component.mensajeError)
      .toBe('Debes iniciar sesión para ver tu carrito.');

    expect(component.cargando).toBe(false);
    expect(carritoServiceMock.obtenerPorUsuario)
      .not.toHaveBeenCalled();
  });

  // Rechaza sesiones que no contienen un JSON válido.
  it('debe rechazar una sesión con JSON incorrecto', () => {
    sessionStorage.setItem('usuario', '{invalido');

    fixture.detectChanges();

    expect(component.mensajeError)
      .toBe('No se pudo identificar al usuario.');

    expect(component.cargando).toBe(false);
    expect(carritoServiceMock.obtenerPorUsuario)
      .not.toHaveBeenCalled();
  });

  // Rechaza identificadores de usuario inválidos.
  it.each([
    { id: 0 },
    { id: -1 },
    { id: 'abc' },
    { id: 1.5 },
    { id: null },
    {}
  ])('debe rechazar un ID inválido: %j', (usuario) => {
    sessionStorage.setItem('usuario', JSON.stringify(usuario));

    fixture.detectChanges();

    expect(component.mensajeError)
      .toBe('No se pudo identificar al usuario.');

    expect(component.cargando).toBe(false);
    expect(carritoServiceMock.obtenerPorUsuario)
      .not.toHaveBeenCalled();
  });

  // Obtiene los registros y los datos del producto.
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

    expect(component.productosCarrito).toHaveLength(1);
    expect(component.productosCarrito[0].producto.nombre)
      .toBe('Cámara de prueba');

    expect(component.cargando).toBe(false);
  });

  // Un carrito sin productos debe mostrar una lista vacía.
  it('debe manejar correctamente un carrito vacío', () => {
    sessionStorage.setItem(
      'usuario',
      JSON.stringify({ id: 61 })
    );

    carritoServiceMock.obtenerPorUsuario.mockReturnValue(
      of([])
    );

    fixture.detectChanges();

    expect(component.productosCarrito).toEqual([]);
    expect(component.cargando).toBe(false);
    expect(component.mensajeError).toBe('');
    expect(productoServiceMock.obtenerPorId)
      .not.toHaveBeenCalled();
  });

  // Gestiona errores al consultar el servicio de carrito.
  it('debe mostrar error cuando falla la consulta del carrito', () => {
    sessionStorage.setItem(
      'usuario',
      JSON.stringify({ id: 61 })
    );

    carritoServiceMock.obtenerPorUsuario.mockReturnValue(
      throwError(() => new Error('Error de servidor'))
    );

    fixture.detectChanges();

    expect(component.mensajeError)
      .toBe('No se pudo consultar el carrito.');

    expect(component.cargando).toBe(false);
  });

  // Conserva los productos disponibles si otro falla.
  it('debe conservar productos válidos cuando otro no se puede cargar', () => {
    sessionStorage.setItem(
      'usuario',
      JSON.stringify({ id: 61 })
    );

    const segundoItem: CarritoItem = {
      id: 2,
      usuarioId: 61,
      productoId: 23,
      cantidad: 1
    };

    carritoServiceMock.obtenerPorUsuario.mockReturnValue(
      of([itemMock, segundoItem])
    );

    productoServiceMock.obtenerPorId.mockImplementation(
      (id: number) => {
        if (id === 22) {
          return of(productoMock);
        }
        return throwError(() => new Error('Producto no disponible'));
      }
    );

    const consoleSpy = vi.spyOn(console, 'error')
      .mockImplementation(() => {});

    fixture.detectChanges();

    expect(component.productosCarrito).toHaveLength(1);
    expect(component.productosCarrito[0].item.productoId)
      .toBe(22);

    expect(component.mensajeError)
      .toBe('Algunos productos no pudieron cargarse.');

    expect(component.cargando).toBe(false);

    consoleSpy.mockRestore();
  });

  // La eliminación exitosa vuelve a cargar el carrito.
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

  // Evita eliminar productos si no hay usuario identificado.
  it('no debe eliminar productos sin usuario autenticado', () => {
    component.usuarioId = null;

    component.eliminarProducto(22);

    expect(carritoServiceMock.eliminar)
      .not.toHaveBeenCalled();
  });

  // Gestiona errores al eliminar un producto.
  it('debe mostrar error cuando falla la eliminación', () => {
    component.usuarioId = 61;

    carritoServiceMock.eliminar.mockReturnValue(
      throwError(() => new Error('Error al eliminar'))
    );

    component.eliminarProducto(22);

    expect(component.mensajeError)
      .toBe('No se pudo eliminar el producto.');
  });

  // No consulta el servicio si no existe usuarioId.
  it('no debe cargar carrito cuando usuarioId es null', () => {
    component.usuarioId = null;

    component.cargarCarrito();

    expect(carritoServiceMock.obtenerPorUsuario)
      .not.toHaveBeenCalled();
  });

  // Aplica correctamente el descuento.
  it('debe calcular el precio con descuento', () => {
    expect(component.obtenerPrecio(productoMock))
      .toBe(9000);
  });

  // Considera descuento y cantidad para calcular el total.
  it('debe calcular correctamente el total del carrito', () => {
    component.productosCarrito = [
      {
        item: itemMock,
        producto: productoMock
      }
    ];

    expect(component.obtenerTotal()).toBe(18000);
  });

  // Un carrito vacío tiene total cero.
  it('debe devolver total cero cuando el carrito está vacío', () => {
    component.productosCarrito = [];

    expect(component.obtenerTotal()).toBe(0);
  });

});