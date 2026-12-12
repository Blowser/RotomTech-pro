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

import { Perfil } from './perfil';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('Perfil', () => {

  let component: Perfil;
  let fixture: ComponentFixture<Perfil>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [Perfil],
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
      TestBed.createComponent(Perfil);

    component =
      fixture.componentInstance;

    await fixture.whenStable();

  });

  it('should create', () => {

    expect(component)
      .toBeTruthy();

  });

  it('inicia con nombre vacío', () => {

    expect(component.nombre)
      .toBe('');

  });

  it('inicia con correo vacío', () => {

    expect(component.correo)
      .toBe('');

  });

  it('inicia con mensaje vacío', () => {

    expect(component.mensaje)
      .toBe('');

  });

  /*
 * FUTURAS PRUEBAS
 *
 * - cargarPerfil() con usuario válido en sessionStorage.
 * - cargarPerfil() cargando datos desde PerfilService.
 * - guardarCambios() cuando actualización es exitosa.
 * - guardarCambios() cuando ocurre un error.
 * - validar actualización de nombre y correo.
 */
});