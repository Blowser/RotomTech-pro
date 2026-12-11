import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Productos } from './productos';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('Productos', () => {
  let component: Productos;
  let fixture: ComponentFixture<Productos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
  imports: [Productos],
  providers: [
    {
      provide: ActivatedRoute,
      useValue: {
        queryParams: of({})
      }
    }
  ]
}).compileComponents();

    fixture = TestBed.createComponent(Productos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
