import { Component } from '@angular/core';
import {AppLogoComponent} from '../../components/register/app-logo/app-logo.component';
import {RegisterFormComponent} from '../../components/register/register-form/register-form.component';
import {AuthBrandingPanelComponent} from '../../components/register/auth-branding-panel/auth-branding-panel.component';
import {FeatureItemComponent} from '../../components/register/feature-item/feature-item.component';
import {FieldInputComponent} from '../../components/register/field-input/field-input.component';

@Component({
  selector: 'app-register-page',
  imports: [
    AppLogoComponent,
    RegisterFormComponent,
    AuthBrandingPanelComponent,

  ],
  templateUrl: './register-page.component.html',
  standalone : true,

  styleUrl: './register-page.component.css'
})
export class RegisterPageComponent {

}
