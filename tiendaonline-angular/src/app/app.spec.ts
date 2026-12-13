import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
  {
    provide: ActivatedRoute,
    useValue: {
      queryParams: of({})
    }
  }
]
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('debe cargar usuario desde sessionStorage', () => {

  sessionStorage.setItem(
    'usuario',
    JSON.stringify({
      nombre: 'Nacho'
    })
  );

  const fixture =
    TestBed.createComponent(
      App
    );

  const app =
    fixture.componentInstance;

  expect(app.usuario.nombre)
    .toBe('Nacho');

  });

  it('debe mantener usuario nulo cuando no existe sessionStorage', () => {

  sessionStorage.removeItem(
    'usuario'
  );

  const fixture =
    TestBed.createComponent(
      App
    );

  const app =
    fixture.componentInstance;

  expect(app.usuario)
    .toBeNull();

  });

  it('debe eliminar usuario al cerrar sesión', () => {

  sessionStorage.setItem(
    'usuario',
    '{}'
  );

  const fixture =
    TestBed.createComponent(
      App
    );

  const app =
    fixture.componentInstance;

  try {

    app.cerrarSesion();

  } catch {}

  expect(
    sessionStorage.getItem(
      'usuario'
    )
  ).toBeNull();

  });



});
