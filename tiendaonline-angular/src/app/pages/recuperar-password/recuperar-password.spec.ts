import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach
} from 'vitest';

import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  provideHttpClient
} from '@angular/common/http';

import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';

import { provideRouter } from '@angular/router';

import { RecuperarPassword } from './recuperar-password';

describe('RecuperarPassword', () => {

  let component: RecuperarPassword;
  let fixture: ComponentFixture<RecuperarPassword>;
  let httpMock: HttpTestingController;

  const apiUrl =
    'http://localhost:8080/usuarios/recuperar-password';

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [RecuperarPassword],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RecuperarPassword);
    component = fixture.componentInstance;

    httpMock = TestBed.inject(HttpTestingController);

    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  // Verifica que no se envíe una petición sin correo.
  it('debe rechazar un correo vacío', () => {

    component.correo = '   ';

    component.recuperarPassword();

    expect(component.esError).toBe(true);
    expect(component.mensaje)
      .toBe('Debes ingresar un correo electrónico.');

    httpMock.expectNone(apiUrl);
  });

  // Comprueba que el correo se envía sin espacios sobrantes.
  it('debe enviar el correo al backend', () => {

    component.correo = '  usuario@test.cl  ';

    component.recuperarPassword();

    const request = httpMock.expectOne(apiUrl);

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      correo: 'usuario@test.cl'
    });

    request.flush({
      mensaje: 'Solicitud recibida'
    });
  });

  // Verifica que la respuesta exitosa actualice la pantalla.
  it('debe mostrar confirmación y limpiar el correo', () => {

    component.correo = 'usuario@test.cl';

    component.recuperarPassword();

    const request = httpMock.expectOne(apiUrl);

    request.flush({
      mensaje: 'Solicitud procesada'
    });

    fixture.detectChanges();

    expect(component.esError).toBe(false);
    expect(component.mensaje).toBe('Solicitud procesada');
    expect(component.correo).toBe('');

    expect(fixture.nativeElement.textContent)
      .toContain('Solicitud procesada');
  });

  // Verifica el mensaje mostrado ante un error del servidor.
  it('debe manejar errores del backend', () => {

    component.correo = 'usuario@test.cl';

    component.recuperarPassword();

    const request = httpMock.expectOne(apiUrl);

    request.flush(
      { error: 'Error interno' },
      {
        status: 500,
        statusText: 'Internal Server Error'
      }
    );

    fixture.detectChanges();

    expect(component.esError).toBe(true);
    expect(component.mensaje)
      .toBe('No fue posible procesar la solicitud. Inténtalo nuevamente.');

    const alerta: HTMLElement =
      fixture.nativeElement.querySelector('.alert-danger');

    expect(alerta).not.toBeNull();
  });

});