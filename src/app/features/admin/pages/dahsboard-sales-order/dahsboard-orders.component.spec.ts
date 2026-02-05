import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DahsboardOrdersComponent } from './dahsboard-orders.component';

describe('DahsboardOrdersComponent', () => {
  let component: DahsboardOrdersComponent;
  let fixture: ComponentFixture<DahsboardOrdersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DahsboardOrdersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DahsboardOrdersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
