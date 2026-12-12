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
import { throwError } from 'rxjs';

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

  const mockService = TestBed.inject(UsuarioService);
  mockService.crear = () =>
  throwError(() => new Error('Error de prueba'));

  component.registrarse();

  expect(component.mensajeError)
    .toBe(
      'No fue posible registrar el usuario'
    );

  });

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




/*
 * FUTURAS PRUEBAS
 *
 * - registro exitoso usando un UsuarioService falso
 * - navegación correcta hacia /login
 * - validación del objeto UsuarioRequest enviado
 * - verificación de llamada a UsuarioService.crear()
 *
 * Actualmente se encuentra cubierta la rama de error.
 */
});