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

import { Productos } from './productos';
import { ActivatedRoute } from '@angular/router';
import { BehaviorSubject, of, throwError, Subject } from 'rxjs';
import { ProductoService } from '../../services/producto';
import { CarritoService } from '../../services/carrito';
import { Producto } from '../../models/producto';

describe('Productos', () => {

  let component: Productos;
  let fixture: ComponentFixture<Productos>;

  let queryParams$: BehaviorSubject<any>;
  let productoServiceMock: {
    obtenerTodos: ReturnType<typeof vi.fn>;
  };
  let carritoServiceMock: {
    agregar: ReturnType<typeof vi.fn>;
  };

  const productosMock = [
    {
      id: 1,
      nombre: 'Camara',
      subcategoria: 'CAMARAS'
    },
    {
      id: 2,
      nombre: 'SD',
      subcategoria: 'TARJETAS_SD'
    }
  ] as Producto[];

  beforeEach(async () => {

    sessionStorage.clear();

    queryParams$ = new BehaviorSubject<any>({});

    productoServiceMock = {
      obtenerTodos: vi.fn().mockReturnValue(of(productosMock))
    };

    carritoServiceMock = {
      agregar: vi.fn().mockReturnValue(of({}))
    };

    await TestBed.configureTestingModule({
      imports: [Productos],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            queryParams: queryParams$.asObservable()
          }
        },
        {
          provide: ProductoService,
          useValue: productoServiceMock
        },
        {
          provide: CarritoService,
          useValue: carritoServiceMock
        }
      ]
    })
    // Se aísla la lógica TypeScript del HTML.

    .compileComponents();

    fixture = TestBed.createComponent(Productos);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it('debe crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debe cargar todos los productos sin subcategoria', () => {
    component.ngOnInit();

    expect(productoServiceMock.obtenerTodos).toHaveBeenCalled();
    expect(component.productos).toEqual(productosMock);
  });

  it('debe filtrar productos por subcategoria', () => {
    queryParams$.next({ subcategoria: 'CAMARAS' });

    component.ngOnInit();

    expect(component.productos).toHaveLength(1);
    expect(component.productos[0].nombre).toBe('Camara');
  });

  it('debe devolver lista vacia si no hay coincidencias', () => {
    queryParams$.next({ subcategoria: 'CONSolas' });

    component.ngOnInit();

    expect(component.productos).toEqual([]);
  });

  it('debe actualizar productos al cambiar queryParams', () => {
    component.ngOnInit();

    queryParams$.next({ subcategoria: 'TARJETAS_SD' });

    expect(component.productos).toHaveLength(1);
    expect(component.productos[0].id).toBe(2);
    expect(productoServiceMock.obtenerTodos).toHaveBeenCalledTimes(2);
  });

  it('debe impedir agregar productos sin iniciar sesion', () => {
    component.agregarAlCarrito(productosMock[0]);

    expect(component.mensajeCarrito)
      .toBe('Debes iniciar sesión para agregar productos.');

    expect(carritoServiceMock.agregar).not.toHaveBeenCalled();
  });

  it('debe rechazar una sesion con JSON invalido', () => {
    sessionStorage.setItem('usuario', '{invalido');

    component.agregarAlCarrito(productosMock[0]);

    expect(component.mensajeCarrito)
      .toBe('No se pudo identificar al usuario.');

    expect(carritoServiceMock.agregar).not.toHaveBeenCalled();
  });

  it.each([
    { id: 0 },
    { id: -5 },
    { id: 'abc' },
    { id: 1.5 },
    { id: null },
    {}
  ])('debe rechazar un usuario con ID invalido: %j', (usuario) => {
    sessionStorage.setItem('usuario', JSON.stringify(usuario));

    component.agregarAlCarrito(productosMock[0]);

    expect(component.mensajeCarrito)
      .toBe('No se pudo identificar al usuario.');

    expect(carritoServiceMock.agregar).not.toHaveBeenCalled();
  });

  it('debe agregar correctamente un producto al carrito', () => {
    sessionStorage.setItem('usuario', JSON.stringify({ id: 10 }));

    component.agregarAlCarrito(productosMock[0]);

    expect(carritoServiceMock.agregar).toHaveBeenCalledWith({
      usuarioId: 10,
      productoId: 1,
      cantidad: 1
    });

    expect(component.mensajeCarrito)
      .toBe('Camara agregado al carrito.');

    expect(component.agregandoProductoId).toBeNull();
  });

  it('debe mostrar error cuando falla el servicio de carrito', () => {
    sessionStorage.setItem('usuario', JSON.stringify({ id: 10 }));

    carritoServiceMock.agregar.mockReturnValue(
      throwError(() => new Error('Error de servidor'))
    );

    component.agregarAlCarrito(productosMock[0]);

    expect(component.mensajeCarrito)
      .toBe('No se pudo agregar el producto al carrito.');

    expect(component.agregandoProductoId).toBeNull();
  });

  it('debe mantener el ID mientras espera respuesta del carrito', () => {
    sessionStorage.setItem('usuario', JSON.stringify({ id: 10 }));

    const respuesta$ = new Subject<any>();
    carritoServiceMock.agregar.mockReturnValue(respuesta$.asObservable());

    component.agregarAlCarrito(productosMock[0]);

    expect(component.agregandoProductoId).toBe(1);
    expect(component.mensajeCarrito).toBe('');

    respuesta$.next({});
    respuesta$.complete();

    expect(component.agregandoProductoId).toBeNull();
    expect(component.mensajeCarrito)
      .toBe('Camara agregado al carrito.');
  });

});