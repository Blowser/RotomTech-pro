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

  /*
   * FUTURAS PRUEBAS
   *
   * - registro exitoso
   * - error al registrar usuario
   * - navegación a login
   * - validación de datos enviados
   * - interacción con UsuarioService
   */

});