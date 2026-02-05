import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardCarriersComponent } from './dashboard-carriers.component';

describe('DashboardCarriersComponent', () => {
  let component: DashboardCarriersComponent;
  let fixture: ComponentFixture<DashboardCarriersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardCarriersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardCarriersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
