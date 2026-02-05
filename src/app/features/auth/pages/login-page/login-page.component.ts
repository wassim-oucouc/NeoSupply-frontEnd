import { Component } from '@angular/core';
import {AppLogoComponent} from "../../components/register/app-logo/app-logo.component";
import {AuthBrandingPanelComponent} from "../../components/register/auth-branding-panel/auth-branding-panel.component";
import {RegisterFormComponent} from "../../components/register/register-form/register-form.component";
import {LoginFormComponent} from '../../components/login/login-form/login-form.component';

@Component({
  selector: 'app-login-page',
    imports: [
        AppLogoComponent,
        AuthBrandingPanelComponent,
      LoginFormComponent
    ],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {

}
