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

import { AdminUsuarios } from './admin-usuarios';

import {
  ActivatedRoute
} from '@angular/router';

import { of } from 'rxjs';
import { UsuarioService } from '../../services/usuario';

describe('AdminUsuarios', () => {

  let component: AdminUsuarios;
  let fixture: ComponentFixture<AdminUsuarios>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [AdminUsuarios],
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
      obtenerTodos: () => of([])
    }
  }
]
    }).compileComponents();

    fixture =
      TestBed.createComponent(
        AdminUsuarios
      );

    component =
      fixture.componentInstance;

    await fixture.whenStable();

  });

  it('should create', () => {

    expect(component)
      .toBeTruthy();

  });

  // La colección principal debe existir y comenzar vacía.
  it('debe iniciar con lista de usuarios vacía', () => {

    expect(component.usuarios)
      .toEqual([]);

  });

  // Verificamos que la propiedad utilizada para
  // almacenar usuarios sea un arreglo válido.
  it('debe mantener una lista válida de usuarios', () => {

    expect(
      Array.isArray(
        component.usuarios
      )
    ).toBe(true);

  });

  it('debe cargar usuarios cuando el servicio responde correctamente', () => {

  const mockService: any =
    TestBed.inject(
      UsuarioService
    );

  mockService.obtenerTodos = () => ({
    subscribe: ({ next }: any) => {

      next([
        {
          id: 1,
          nombre: 'Nacho'
        }
      ]);

    }
  });

  component.ngOnInit();

  expect(
    component.usuarios.length
  ).toBe(1);

  });

  /*
 * NIVEL 2 - MOCKS
 *
 *  cargar usuarios correctamente.
 *
 * Pendientes:
 *
 * - rama error() al obtener usuarios.
 * - validar contenido de usuarios.
 * - cobertura completa de ngOnInit().
 * - cubrir detectChanges().
 */
});