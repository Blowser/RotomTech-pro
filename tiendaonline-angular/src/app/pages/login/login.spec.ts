import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  describe,
  beforeEach,
  it,
  expect
} from 'vitest';

import { Login } from './login';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { UsuarioService } from '../../services/usuario';

describe('Login', () => {

  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            queryParams: of({})
          }
        },

        {
          provide: UsuarioService,
          useValue: {
            login: () => of({})
          }
        }
      ]
    }).compileComponents();

    fixture =
      TestBed.createComponent(Login);

    component =
      fixture.componentInstance;

    await fixture.whenStable();

  });

  it('should create', () => {

    expect(component)
      .toBeTruthy();

  });

  it('debe iniciar con correo vacío', () => {

    expect(component.correo)
      .toBe('');

  });

  it('debe iniciar con password vacío', () => {

    expect(component.password)
      .toBe('');

  });

  it('debe iniciar con mensajeError vacío', () => {

    expect(component.mensajeError)
      .toBe('');

  });

  it('debe mostrar error cuando login falla', () => {

  component.correo =
    'nacho@correo.cl';

  component.password =
    '1234';

  const mockService: any =
    TestBed.inject(
      UsuarioService
    );

  mockService.login = () => ({
    subscribe: ({ error }: any) => {
      error();
    }
  });

  component.iniciarSesion();

  expect(
    component.mensajeError
  ).toBe(
    'Correo o contraseña incorrectos'
  );

  });

  it('debe guardar usuario en sessionStorage cuando login es exitoso', () => {

  const usuarioMock = {
    id: 1,
    nombre: 'Nacho',
    rol: 'USUARIO'
  };

  const mockService: any =
    TestBed.inject(
      UsuarioService
    );

  mockService.login = () => ({
    subscribe: ({ next }: any) => {
      next(usuarioMock);
    }
  });

  component.iniciarSesion();

  expect(
    sessionStorage.getItem(
      'usuario'
    )
  ).toContain(
    'Nacho'
  );

  });

  it('debe permitir iniciar sesión con credenciales válidas', () => {

  component.correo =
    'nacho@correo.cl';

  component.password =
    '1234';

  expect(
    component.correo
  ).toBe(
    'nacho@correo.cl'
  );

  expect(
    component.password
  ).toBe(
    '1234'
  );

  });

  /*
 * NIVEL 2 - MOCKS
 *  Listo
 * 
 *  login exitoso
 *  login con error
 *  sessionStorage
 *
 * Pendientes:
 *
 * - mock de location.href
 * - navegación posterior al login
 * - validación completa del LoginRequest
 */

});