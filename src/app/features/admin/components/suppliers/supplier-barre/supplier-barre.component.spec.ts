import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupplierBarreComponent } from './supplier-barre.component';

describe('SupplierBarreComponent', () => {
  let component: SupplierBarreComponent;
  let fixture: ComponentFixture<SupplierBarreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupplierBarreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupplierBarreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
