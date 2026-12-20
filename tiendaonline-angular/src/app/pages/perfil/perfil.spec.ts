import {
  describe,
  beforeEach,
  afterEach,
  it,
  expect,
  vi
} from 'vitest';

import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { of, throwError } from 'rxjs';

import { Perfil } from './perfil';
import { PerfilService } from '../../services/perfil';

describe('Perfil', () => {

  let component: Perfil;
  let fixture: ComponentFixture<Perfil>;

  const perfilMock = {
    id: 1,
    nombre: 'Nacho',
    correo: 'nacho@correo.cl'
  };

  const perfilServiceMock = {
    obtenerPorId: vi.fn(),
    actualizar: vi.fn()
  };

  beforeEach(async () => {

    // Cada prueba comienza sin una sesión anterior.
    sessionStorage.clear();

    vi.clearAllMocks();

    perfilServiceMock.obtenerPorId.mockReturnValue(
      of(perfilMock)
    );

    perfilServiceMock.actualizar.mockReturnValue(
      of({})
    );

    await TestBed.configureTestingModule({
      imports: [Perfil],
      providers: [
        {
          provide: PerfilService,
          useValue: perfilServiceMock
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Perfil);
    component = fixture.componentInstance;

    fixture.detectChanges();

    await fixture.whenStable();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('inicia con nombre vacío cuando no existe sesión', () => {
    expect(component.nombre).toBe('');
  });

  it('inicia con correo vacío cuando no existe sesión', () => {
    expect(component.correo).toBe('');
  });

  it('inicia con mensaje vacío', () => {
    expect(component.mensaje).toBe('');
  });

  it('debe cargar datos del perfil cuando existe un usuario en sessionStorage', () => {

    sessionStorage.setItem(
      'usuario',
      JSON.stringify({ id: 1 })
    );

    component.cargarPerfil();

    expect(perfilServiceMock.obtenerPorId)
      .toHaveBeenCalledWith(1);

    expect(component.nombre).toBe('Nacho');
    expect(component.correo).toBe('nacho@correo.cl');
  });

  it('debe mostrar mensaje de error cuando actualizar falla', () => {

    sessionStorage.setItem(
      'usuario',
      JSON.stringify({ id: 1 })
    );

    perfilServiceMock.actualizar.mockReturnValue(
      throwError(() => new Error('Error de prueba'))
    );

    component.guardarCambios();

    expect(component.mensaje)
      .toBe('❌ Error al actualizar perfil');
  });

  it('debe mostrar mensaje de éxito cuando actualiza correctamente', () => {

    sessionStorage.setItem(
      'usuario',
      JSON.stringify({ id: 1 })
    );

    component.nombre = 'Nacho Actualizado';
    component.correo = 'nuevo@correo.cl';
    component.password = 'NuevaClave123';

    component.guardarCambios();

    expect(perfilServiceMock.actualizar)
      .toHaveBeenCalledWith(1, {
        nombre: 'Nacho Actualizado',
        correo: 'nuevo@correo.cl',
        password: 'NuevaClave123'
      });

    expect(component.mensaje)
      .toBe('✅ Perfil actualizado correctamente');

    expect(component.password).toBe('');

    const usuarioGuardado = JSON.parse(
      sessionStorage.getItem('usuario')!
    );

    expect(usuarioGuardado.nombre)
      .toBe('Nacho Actualizado');

    expect(usuarioGuardado.correo)
      .toBe('nuevo@correo.cl');
  });

});