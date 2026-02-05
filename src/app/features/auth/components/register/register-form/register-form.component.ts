import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PasswordInputComponent } from '../password-input/password-input.component';
import { FieldInputComponent } from '../field-input/field-input.component';
import { AuthServiceService } from '../../../../../services/auth-service.service';
import { ClientService } from '../../../../../services/client.service';

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PasswordInputComponent,
    FieldInputComponent,
    FormsModule,
  ],
  templateUrl: './register-form.component.html',
  styleUrl: './register-form.component.css'
})
export class RegisterFormComponent {
  formRegistration: FormGroup;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthServiceService,
    private clientService: ClientService,
    private router: Router
  ) {
    this.formRegistration = this.fb.group({
      prenom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      nom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(100)]],
      confirm_password: ['', [Validators.required, Validators.minLength(6)]],
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirm_password');

    if (!password || !confirmPassword) {
      return null;
    }

    return password.value === confirmPassword.value ? null : { passwordMismatch: true };
  }

  onSubmit(): void {
    if (this.formRegistration.invalid) {
      this.formRegistration.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formData = {
      prenom: this.formRegistration.value.prenom,
      nom: this.formRegistration.value.nom,
      email: this.formRegistration.value.email,
      password: this.formRegistration.value.password,
      phoneNumber: this.formRegistration.value.phoneNumber,
      roles: ['ROLE_CLIENT'],
      active: true
    };

    this.clientService.create(formData as any).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = 'Inscription réussie! Redirection vers la page de connexion...';
        setTimeout(() => {
          this.router.navigate(['/app/login']);
        }, 2000);
      },
      error: (error) => {
        console.log(error)
        this.loading = false;
        this.errorMessage = error.error?.message || 'Une erreur est survenue lors de l\'inscription. Veuillez réessayer.';
        console.error('Registration error:', error);
      }
    });
  }

  get prenom() {
    return this.formRegistration.get('prenom');
  }

  get nom() {
    return this.formRegistration.get('nom');
  }

  get email() {
    return this.formRegistration.get('email');
  }

  get phoneNumber() {
    return this.formRegistration.get('phoneNumber');
  }

  get password() {
    return this.formRegistration.get('password');
  }

  get confirm_password() {
    return this.formRegistration.get('confirm_password');
  }
}
