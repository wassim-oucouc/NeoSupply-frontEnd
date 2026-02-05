import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagerSuppliersComponent } from './manager-suppliers.component';

describe('ManagerSuppliersComponent', () => {
  let component: ManagerSuppliersComponent;
  let fixture: ComponentFixture<ManagerSuppliersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagerSuppliersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManagerSuppliersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
