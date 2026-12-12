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

  /*
   * FUTURAS PRUEBAS DE COBERTURA REAL:
   *
   * - iniciarSesion() cuando login es correcto
   * - iniciarSesion() cuando login falla
   * - verificar sessionStorage
   * - verificar mensaje de error
   * - verificar navegación
   *
   * Estas pruebas requerirán mockear UsuarioService.
   */

});