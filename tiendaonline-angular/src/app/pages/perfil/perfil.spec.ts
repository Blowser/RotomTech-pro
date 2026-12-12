import { ComponentFixture, TestBed } from '@angular/core/testing';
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
  expect(component).toBeTruthy();
});

it('no debe cargar perfil si no existe usuario en sessionStorage', () => {

  sessionStorage.removeItem('usuario');

  component.nombre = '';
  component.correo = '';

  component.cargarPerfil();

  expect(component.nombre)
    .toBe('');

  expect(component.correo)
    .toBe('');

});

it('no debe guardar cambios si no existe usuario en sessionStorage', () => {

  sessionStorage.removeItem('usuario');

  component.mensaje = '';

  component.guardarCambios();

  expect(component.mensaje)
    .toBe('');

});

});