import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagerSalesOrdersComponent } from './manager-sales-orders.component';

describe('ManagerSalesOrdersComponent', () => {
  let component: ManagerSalesOrdersComponent;
  let fixture: ComponentFixture<ManagerSalesOrdersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagerSalesOrdersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManagerSalesOrdersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
