import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Registro } from './registro';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('Registro', () => {
  let component: Registro;
  let fixture: ComponentFixture<Registro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Registro],
      providers: [
  {
    provide: ActivatedRoute,
    useValue: {
      queryParams: of({})
    }
  }
]
    }).compileComponents();

    fixture = TestBed.createComponent(Registro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
