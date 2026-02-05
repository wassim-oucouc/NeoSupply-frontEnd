import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagerCarriersComponent } from './manager-carriers.component';

describe('ManagerCarriersComponent', () => {
  let component: ManagerCarriersComponent;
  let fixture: ComponentFixture<ManagerCarriersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagerCarriersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManagerCarriersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
