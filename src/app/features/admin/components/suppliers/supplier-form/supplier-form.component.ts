import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SupplierService } from '../../../../../services/supplier.service';
import { AuthServiceService } from '../../../../../services/auth-service.service';

@Component({
  selector: 'app-supplier-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './supplier-form.component.html',
  styles: []
})
export class SupplierFormComponent implements OnInit {
  supplierForm: FormGroup;
  isEditMode = false;
  supplierId?: number;
  loading = false;
  submitted = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private supplierService: SupplierService,
    private authService: AuthServiceService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.supplierForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      contact: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.supplierId = +params['id'];
        this.loadSupplier(this.supplierId);
      }
    });
  }

  loadSupplier(id: number): void {
    this.loading = true;
    this.supplierService.findById(id).subscribe({
      next: (data) => {
        this.supplierForm.patchValue(data);
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.supplierForm.invalid) {
      this.supplierForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    const data = this.supplierForm.value;

    if (this.isEditMode && this.supplierId) {
      this.supplierService.update(this.supplierId, data).subscribe({
        next: () => this.router.navigate([this.getRedirectUrl()]),
        error: (err) => {
          this.loading = false;
          this.errorMessage = err.error?.message || 'Erreur lors de la modification du fournisseur';
        }
      });
    } else {
      this.supplierService.create(data).subscribe({
        next: () => this.router.navigate([this.getRedirectUrl()]),
        error: (err) => {
          this.loading = false;
          this.errorMessage = err.error?.message || 'Erreur lors de la création du fournisseur';
        }
      });
    }
  }

  private getRedirectUrl(): string {
    return this.authService.isManager() ? '/manager/suppliers' : '/admin/suppliers';
  }

  get name() {
    return this.supplierForm.get('name');
  }

  get contact() {
    return this.supplierForm.get('contact');
  }

  get email() {
    return this.supplierForm.get('email');
  }
}
