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
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { UsuarioService } from '../../services/usuario';

describe('Registro', () => {

  let component: Registro;
  let fixture: ComponentFixture<Registro>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [Registro],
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
      crear: () => of({})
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

  it('debe iniciar con nombre vacío', () => {

    expect(component.nombre)
      .toBe('');

  });

  it('debe iniciar con correo vacío', () => {

    expect(component.correo)
      .toBe('');

  });

  it('debe iniciar con mensajeError vacío', () => {

    expect(component.mensajeError)
      .toBe('');

  });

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
  it('debe mostrar error cuando UsuarioService falla', () => {

  component.nombre = 'Nacho';
  component.correo = 'nacho@correo.cl';

  component.password = '1234';
  component.confirmarPassword = '1234';

  const mockService =
    TestBed.inject(UsuarioService);

  mockService.crear = () => ({
    subscribe: ({ error }: any) => {
      error();
    }
  }) as any;

  component.registrarse();

  expect(component.mensajeError)
    .toBe(
      'No fue posible registrar el usuario'
    );

});
/*
 * FUTURAS PRUEBAS
 *
 * - registro exitoso (mock UsuarioService)
 * - error al registrar usuario (mock UsuarioService)
 * - navegación a login
 * - validación de datos enviados
 * - interacción con UsuarioService
 *
 * Estas pruebas requerirán simular respuestas del backend
 * para evitar llamadas reales a Oracle o Spring Boot.
 */

/*
 * NIVEL 2 - MOCKS
 *
 * - registro exitoso usando un UsuarioService falso
 * - registro con error usando un UsuarioService falso
 *
 * Objetivo:
 * cubrir ramas next() y error()
 */

});