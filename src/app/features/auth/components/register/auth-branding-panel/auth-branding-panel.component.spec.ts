import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthBrandingPanelComponent } from './auth-branding-panel.component';

describe('AuthBrandingPanelComponent', () => {
  let component: AuthBrandingPanelComponent;
  let fixture: ComponentFixture<AuthBrandingPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthBrandingPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuthBrandingPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
