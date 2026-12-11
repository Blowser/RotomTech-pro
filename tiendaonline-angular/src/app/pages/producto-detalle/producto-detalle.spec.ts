import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductoDetalle } from './producto-detalle';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('ProductoDetalle', () => {
  let component: ProductoDetalle;
  let fixture: ComponentFixture<ProductoDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductoDetalle],
      providers: [
  {
    provide: ActivatedRoute,
    useValue: {
      snapshot: {
        paramMap: {
          get: () => null
        }
      }
    }
  }
]
      
    }).compileComponents();

    fixture = TestBed.createComponent(ProductoDetalle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
