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
import { PerfilService } from '../../services/perfil';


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
        },

        {
          provide: PerfilService,
          useValue: {
            obtenerPorId: () => of({
              id: 1,
              nombre: 'Nacho',
              correo: 'nacho@correo.cl'
            }),
            actualizar: () => ({
              subscribe: ({ next }: any) => {
                next();
              }
            })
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

  it('debe cargar datos del perfil cuando existe un usuario en sessionStorage', () => {

  sessionStorage.setItem(
    'usuario',
    JSON.stringify({
      id: 1
    })
  );

  const mockService: any =
    TestBed.inject(PerfilService);

  mockService.obtenerPorId = () =>
    ({
      subscribe: (callback: any) => {

        callback({
          nombre: 'Nacho',
          correo: 'nacho@correo.cl'
        });

      }
    }) as any;

  component.cargarPerfil();

  expect(component.nombre)
    .toBe('Nacho');

  expect(component.correo)
    .toBe('nacho@correo.cl');

  });

  it('debe mostrar mensaje de error cuando actualizar falla', () => {

  sessionStorage.setItem(
    'usuario',
    JSON.stringify({
      id: 1
    })
  );

  const mockService: any =
    TestBed.inject(PerfilService);

  mockService.actualizar = () => ({
    subscribe: ({ error }: any) => {
      error();
    }
  });

  component.guardarCambios();

  expect(component.mensaje)
    .toBe(
      '❌ Error al actualizar perfil'
    );

  });

  it('debe mostrar mensaje de éxito cuando actualiza correctamente', () => {

  sessionStorage.setItem(
    'usuario',
    JSON.stringify({
      id: 1
    })
  );

  const mockService: any =
    TestBed.inject(PerfilService);

  mockService.actualizar = () => ({
    subscribe: ({ next }: any) => {
      next();
    }
  });

  component.guardarCambios();

  expect(component.mensaje)
    .toBe(
      '✅ Perfil actualizado correctamente'
    );

  });



/*
 * NIVEL 2 - MOCKS
 *
 *  cargarPerfil() con usuario válido.
 *  carga de datos desde PerfilService.
 *  guardarCambios() con actualización exitosa.
 *  guardarCambios() con error.
 *
 * Pendientes:
 *
 * - validar actualización de nombre y correo en sessionStorage.
 * - verificar limpieza de password después de actualizar.
 * - comprobar que cargarPerfil() se ejecuta tras un guardado exitoso.
 * - cobertura completa de la actualización del usuario.
 *
 * Objetivo:
 * cubrir completamente las ramas next() y error()
 * del componente Perfil.
 */
});