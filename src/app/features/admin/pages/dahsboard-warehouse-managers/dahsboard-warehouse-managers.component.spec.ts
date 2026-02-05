import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DahsboardWarehouseManagersComponent } from './dahsboard-warehouse-managers.component';

describe('DahsboardWarehouseManagersComponent', () => {
  let component: DahsboardWarehouseManagersComponent;
  let fixture: ComponentFixture<DahsboardWarehouseManagersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DahsboardWarehouseManagersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DahsboardWarehouseManagersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
