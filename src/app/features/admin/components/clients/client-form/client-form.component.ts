import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClientService } from '../../../../../services/client.service';
import { Client } from '../../../../../models/client.model';

@Component({
    selector: 'app-client-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './client-form.component.html',
    styles: []
})
export class ClientFormComponent implements OnInit {
    clientForm: FormGroup;
    isEditMode = false;
    clientId?: number;
    loading = false;
    submitted = false;
    errorMessage = '';

    constructor(
        private fb: FormBuilder,
        private clientService: ClientService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.clientForm = this.fb.group({
            prenom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
            nom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
            email: ['', [Validators.required, Validators.email]],
            phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]],
            password: ['', [Validators.minLength(6)]], // Only required for create mode
            active: [true]
        });
    }

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.clientId = +params['id'];
                this.loadClient(this.clientId);
                // Remove password requirement in edit mode
                this.clientForm.get('password')?.clearValidators();
                this.clientForm.get('password')?.updateValueAndValidity();
            } else {
                // Add password requirement in create mode
                this.clientForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
                this.clientForm.get('password')?.updateValueAndValidity();
            }
        });
    }

    loadClient(id: number): void {
        this.loading = true;
        this.clientService.findById(id).subscribe({
            next: (data: Client) => {
                this.clientForm.patchValue(data);
                this.loading = false;
            },
            error: (err) => {
                console.error(err);
                this.loading = false;
                this.errorMessage = 'Erreur lors du chargement du client';
            }
        });
    }

    onSubmit(): void {
        this.submitted = true;
        if (this.clientForm.invalid) {
            this.clientForm.markAllAsTouched();
            return;
        }

        this.loading = true;
        this.errorMessage = '';
        const formData = { ...this.clientForm.value };

        // Add roles for client
        formData.roles = ['ROLE_CLIENT'];

        // Remove password if empty in edit mode
        if (this.isEditMode && !formData.password) {
            delete formData.password;
        }

        if (this.isEditMode && this.clientId) {
            this.clientService.update(this.clientId, formData).subscribe({
                next: () => this.router.navigate(['/admin/clients']),
                error: (err) => {
                    this.loading = false;
                    this.errorMessage = err.error?.message || 'Erreur lors de la modification du client';
                }
            });
        } else {
            this.clientService.create(formData).subscribe({
                next: () => this.router.navigate(['/admin/clients']),
                error: (err) => {
                    this.loading = false;
                    this.errorMessage = err.error?.message || 'Erreur lors de la création du client';
                }
            });
        }
    }

    get prenom() {
        return this.clientForm.get('prenom');
    }

    get nom() {
        return this.clientForm.get('nom');
    }

    get email() {
        return this.clientForm.get('email');
    }

    get phoneNumber() {
        return this.clientForm.get('phoneNumber');
    }

    get password() {
        return this.clientForm.get('password');
    }

    get active() {
        return this.clientForm.get('active');
    }
}
