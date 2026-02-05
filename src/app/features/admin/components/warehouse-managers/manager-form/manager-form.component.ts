import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ManagerService } from '../../../../../services/manager.service';

@Component({
  selector: 'app-manager-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './manager-form.component.html',
  styles: []
})
export class ManagerFormComponent implements OnInit {
  managerForm: FormGroup;
  loading = false;
  submitted = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private managerService: ManagerService,
    private router: Router
  ) {
    this.managerForm = this.fb.group({
      prenom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      nom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      active: [true]
    });
  }

  ngOnInit(): void {
    // Only create mode is supported
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.managerForm.invalid) {
      this.managerForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    const formData = { ...this.managerForm.value };

    formData.roles = ['ROLE_WAREHOUSE_MANAGER'];

    this.managerService.create(formData).subscribe({
      next: () => this.router.navigate(['/admin/managers']),
      error: (err) => {
        console.error(err)
        this.loading = false;
        this.errorMessage = err.error?.message || 'Erreur lors de la création du gestionnaire';
      }
    });
  }

  get prenom() {
    return this.managerForm.get('prenom');
  }

  get nom() {
    return this.managerForm.get('nom');
  }

  get email() {
    return this.managerForm.get('email');
  }

  get password() {
    return this.managerForm.get('password');
  }

  get active() {
    return this.managerForm.get('active');
  }
}
