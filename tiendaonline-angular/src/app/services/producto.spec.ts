import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';

import { ProductoService } from './producto';
import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach
} from 'vitest';

describe('ProductoService', () => {

  let service: ProductoService;
  let httpMock: HttpTestingController;

  const apiUrl = 'http://localhost:8080/productos';

  beforeEach(() => {

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });

    service =
      TestBed.inject(ProductoService);

    httpMock =
      TestBed.inject(HttpTestingController);
  });

  afterEach(() => {

    httpMock.verify();

  });

  it('debe obtener todos los productos', () => {

    const productosMock = [
      { id: 1, nombre: 'Producto 1' }
    ];

    service.obtenerTodos()
      .subscribe(productos => {

        expect(productos)
          .toEqual(productosMock);

      });

    const req =
      httpMock.expectOne(apiUrl);

    expect(req.request.method)
      .toBe('GET');

    req.flush(productosMock);

  });

  it('debe obtener un producto por id', () => {

    const productoMock =
      { id: 1, nombre: 'Producto 1' };

    service.obtenerPorId(1)
      .subscribe(producto => {

        expect(producto)
          .toEqual(productoMock);

      });

    const req =
      httpMock.expectOne(`${apiUrl}/1`);

    expect(req.request.method)
      .toBe('GET');

    req.flush(productoMock);

  });

  it('debe crear un producto', () => {

    const productoMock =
      { id: 1, nombre: 'Producto Nuevo' };

    service.crear(productoMock as any)
      .subscribe(producto => {

        expect(producto)
          .toEqual(productoMock);

      });

    const req =
      httpMock.expectOne(apiUrl);

    expect(req.request.method)
      .toBe('POST');

    expect(req.request.body)
      .toEqual(productoMock);

    req.flush(productoMock);

  });

  it('debe actualizar un producto', () => {

    const productoMock =
      { id: 1, nombre: 'Producto Actualizado' };

    service.actualizar(
      1,
      productoMock as any
    ).subscribe(producto => {

      expect(producto)
        .toEqual(productoMock);

    });

    const req =
      httpMock.expectOne(`${apiUrl}/1`);

    expect(req.request.method)
      .toBe('PUT');

    expect(req.request.body)
      .toEqual(productoMock);

    req.flush(productoMock);

  });

  it('debe eliminar un producto', () => {

    service.eliminar(1)
      .subscribe();

    const req =
      httpMock.expectOne(`${apiUrl}/1`);

    expect(req.request.method)
      .toBe('DELETE');

    req.flush(null);

  });

});