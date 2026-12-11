import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminUsuarios } from './admin-usuarios';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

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
  }
]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminUsuarios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
