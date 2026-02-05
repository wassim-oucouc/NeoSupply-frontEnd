import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DahsboardSuppliersComponent } from './dahsboard-suppliers.component';

describe('DahsboardSuppliersComponent', () => {
  let component: DahsboardSuppliersComponent;
  let fixture: ComponentFixture<DahsboardSuppliersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DahsboardSuppliersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DahsboardSuppliersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
