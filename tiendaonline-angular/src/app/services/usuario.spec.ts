import { TestBed } from '@angular/core/testing';

import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';

import { UsuarioService } from './usuario';

import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach
} from 'vitest';

describe('UsuarioService', () => {

  let service: UsuarioService;
  let httpMock: HttpTestingController;

  const apiUrl =
    'http://localhost:8080/usuarios';

  beforeEach(() => {

    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });

    service =
      TestBed.inject(
        UsuarioService
      );

    httpMock =
      TestBed.inject(
        HttpTestingController
      );

  });

  afterEach(() => {

    httpMock.verify();

  });

  it('should be created', () => {

    expect(service)
      .toBeTruthy();

  });

  it('debe obtener todos los usuarios', () => {

    const usuariosMock = [
      {
        id: 1,
        nombre: 'Nacho'
      }
    ];

    service.obtenerTodos()
      .subscribe(usuarios => {

        expect(usuarios)
          .toEqual(
            usuariosMock
          );

      });

    const req =
      httpMock.expectOne(
        apiUrl
      );

    expect(
      req.request.method
    ).toBe('GET');

    req.flush(
      usuariosMock
    );

  });

  it('debe obtener un usuario por id', () => {

    const usuarioMock = {
      id: 1,
      nombre: 'Nacho'
    };

    service.obtenerPorId(1)
      .subscribe(usuario => {

        expect(usuario)
          .toEqual(
            usuarioMock
          );

      });

    const req =
      httpMock.expectOne(
        `${apiUrl}/1`
      );

    expect(
      req.request.method
    ).toBe('GET');

    req.flush(
      usuarioMock
    );

  });

  it('debe realizar login', () => {

    const loginRequest = {
      correo: 'nacho@correo.cl',
      password: '1234'
    };

    const usuarioMock = {
      id: 1,
      nombre: 'Nacho'
    };

    service.login(
      loginRequest as any
    ).subscribe(usuario => {

      expect(usuario)
        .toEqual(
          usuarioMock
        );

    });

    const req =
      httpMock.expectOne(
        `${apiUrl}/login`
      );

    expect(
      req.request.method
    ).toBe('POST');

    expect(
      req.request.body
    ).toEqual(
      loginRequest
    );

    req.flush(
      usuarioMock
    );

  });

  it('debe crear un usuario', () => {

    const usuarioMock = {
      id: 1,
      nombre: 'Nacho'
    };

    service.crear(
      usuarioMock as any
    ).subscribe(usuario => {

      expect(usuario)
        .toEqual(
          usuarioMock
        );

    });

    const req =
      httpMock.expectOne(
        apiUrl
      );

    expect(
      req.request.method
    ).toBe('POST');

    expect(
      req.request.body
    ).toEqual(
      usuarioMock
    );

    req.flush(
      usuarioMock
    );

  });

  it('debe actualizar un usuario', () => {

    const usuarioMock = {
      id: 1,
      nombre: 'Nacho Actualizado'
    };

    service.actualizar(
      1,
      usuarioMock as any
    ).subscribe(usuario => {

      expect(usuario)
        .toEqual(
          usuarioMock
        );

    });

    const req =
      httpMock.expectOne(
        `${apiUrl}/1`
      );

    expect(
      req.request.method
    ).toBe('PUT');

    expect(
      req.request.body
    ).toEqual(
      usuarioMock
    );

    req.flush(
      usuarioMock
    );

  });

  it('debe eliminar un usuario', () => {

    service.eliminar(1)
      .subscribe();

    const req =
      httpMock.expectOne(
        `${apiUrl}/1`
      );

    expect(
      req.request.method
    ).toBe('DELETE');

    req.flush(
      null
    );

  });

  /*
   * COBERTURA COMPLETA SERVICE
   *
   * login()
   * obtenerTodos()
   * obtenerPorId()
   * crear()
   * actualizar()
   * eliminar()
   */
});