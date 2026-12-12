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

import { Home } from './home';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('Home', () => {

  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [Home],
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
      TestBed.createComponent(Home);

    component =
      fixture.componentInstance;

    await fixture.whenStable();

  });

  it('should create', () => {

    expect(component)
      .toBeTruthy();

  });

  it('debe iniciar con categoria SEGURIDAD', () => {

    expect(component.categoriaSeleccionada)
      .toBe('SEGURIDAD');

  });

  it('debe cambiar categoria al seleccionarCategoria', () => {

    component.seleccionarCategoria(
      'ALMACENAMIENTO'
    );

    expect(component.categoriaSeleccionada)
      .toBe('ALMACENAMIENTO');

  });

  it('debe limpiar subcategoria al cambiar categoria', () => {

    component.subcategoriaSeleccionada =
      'CAMARAS';

    component.seleccionarCategoria(
      'ALMACENAMIENTO'
    );

    expect(component.subcategoriaSeleccionada)
      .toBe('');

  });

  it('debe obtener subcategorias de la categoria actual', () => {

    component.categoriaSeleccionada =
      'SEGURIDAD';

    expect(
      component.obtenerSubcategorias()
    ).toEqual([
      'CAMARAS',
      'CAJAS_FUERTES'
    ]);

  });

  it('debe seleccionar una subcategoria', () => {

    component.seleccionarSubcategoria(
      'CAMARAS'
    );

    expect(component.subcategoriaSeleccionada)
      .toBe('CAMARAS');

  });

  /*
   * FUTURAS PRUEBAS
   *
   * - cargar productos desde ProductoService
   * - filtrar productos por subcategoria
   * - validar lista productosFiltrados
   * - cubrir rama if(subcategoria)
   * - cubrir rama else
   */

});