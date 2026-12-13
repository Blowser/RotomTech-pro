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

import { Registro } from './registro';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { UsuarioService } from '../../services/usuario';
import { throwError } from 'rxjs';

describe('Registro', () => {

  let component: Registro;
  let fixture: ComponentFixture<Registro>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [Registro],
      providers: [

        // Simula ActivatedRoute para que el componente
        // pueda construirse sin depender del router real.
        {
          provide: ActivatedRoute,
          useValue: {
            queryParams: of({})
          }
        },

        // Mock inicial de UsuarioService.
        // Evita llamadas reales al backend durante los tests.
        {
          provide: UsuarioService,
          useValue: {
            crear: () => of({})
          }
        },

        // Mock inicial de Router.
        // Evita navegación real durante los tests.
        {
          provide: Router,
          useValue: {
            navigate: () => Promise.resolve(true)
          }
        }

      ]
    }).compileComponents();

    fixture =
      TestBed.createComponent(Registro);

    component =
      fixture.componentInstance;

    await fixture.whenStable();

  });

  it('should create', () => {

    expect(component)
      .toBeTruthy();

  });

  // Verifica el estado inicial del componente.
  it('debe iniciar con nombre vacío', () => {

    expect(component.nombre)
      .toBe('');

  });

  // Verifica el estado inicial del componente.
  it('debe iniciar con correo vacío', () => {

    expect(component.correo)
      .toBe('');

  });

  // Verifica el estado inicial del componente.
  it('debe iniciar con mensajeError vacío', () => {

    expect(component.mensajeError)
      .toBe('');

  });

  // Valida la regla de negocio:
  // ambas contraseñas deben coincidir.
  it('debe mostrar error cuando las contraseñas no coinciden', () => {

    component.password =
      '1234';

    component.confirmarPassword =
      '5678';

    component.registrarse();

    expect(component.mensajeError)
      .toBe(
        'Las contraseñas no coinciden'
      );

  });

  // Simula un error del backend utilizando un mock.
  // Permite cubrir la rama error() del subscribe.
  it('debe mostrar error cuando UsuarioService falla', () => {

    component.nombre =
      'Nacho';

    component.correo =
      'nacho@correo.cl';

    component.password =
      '1234';

    component.confirmarPassword =
      '1234';

    const mockService =
      TestBed.inject(UsuarioService);

    mockService.crear = () =>
      throwError(() =>
        new Error('Error de prueba'));

    component.registrarse();

    expect(component.mensajeError)
      .toBe(
        'No fue posible registrar el usuario'
      );

  });

  // Comprueba que el mensaje previo se limpia antes
  // de ejecutar una nueva validación.
  it('debe limpiar mensajeError antes de registrar', () => {

    component.mensajeError =
      'Error anterior';

    component.password =
      '1234';

    component.confirmarPassword =
      '5678';

    component.registrarse();

    expect(component.mensajeError)
      .toBe(
        'Las contraseñas no coinciden'
      );

  });

  // Simula un registro exitoso utilizando un UsuarioService falso.
  // Permite cubrir la rama next() del subscribe.
  it('debe completar el registro correctamente', () => {

    component.nombre = 'Nacho';

    component.correo =
      'nacho@correo.cl';

    component.password =
      '1234';

    component.confirmarPassword =
      '1234';

    const mockService =
      TestBed.inject(
        UsuarioService
      );

    mockService.crear = () =>
      ({
        subscribe: ({ next }: any) => {
          next();
        }
      }) as any;

    component.registrarse();

    // Si llegamos aquí sin errores,
    // significa que la rama next()
    // fue ejecutada correctamente.

    expect(component.mensajeError)
      .toBe('');

  });


  it('debe intentar navegar a login cuando el registro es exitoso', () => {

  component.nombre = 'Nacho';
  component.correo = 'nacho@correo.cl';

  component.password = '1234';
  component.confirmarPassword = '1234';

  const mockService =
    TestBed.inject(UsuarioService);

  let navego =
    false;

  component['router'].navigate =
    () => {

      navego = true;

      return Promise.resolve(true);

    };

  mockService.crear = () =>
    ({
      subscribe: ({ next }: any) => {
        next();
      }
    }) as any;

  component.registrarse();

  expect(navego)
    .toBe(true);

  });



  /*
   * FUTURAS PRUEBAS
   *


   * - validación del objeto UsuarioRequest enviado
   * - comprobación de llamada a UsuarioService.crear()
   *
   * Actualmente se encuentra cubierta:
   *  validación de contraseñas
   *  limpieza de mensajes
   *  rama error() del subscribe
   *  registro exitoso (mock UsuarioService)
   *  navegación a /login
   */

});