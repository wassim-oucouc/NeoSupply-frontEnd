import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CarrierService } from '../../../../../services/carrier.service';
import { Carrier } from '../../../../../models/carrier.model';

@Component({
    selector: 'app-carrier-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './carrier-form.component.html',
    styles: []
})
export class CarrierFormComponent implements OnInit {
    carrierForm: FormGroup;
    isEditMode = false;
    carrierId?: number;
    loading = false;
    submitted = false;
    errorMessage = '';

    constructor(
        private fb: FormBuilder,
        private carrierService: CarrierService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.carrierForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
            active: [true]
        });
    }

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.carrierId = +params['id'];
                this.loadCarrier(this.carrierId);
            }
        });
    }

    loadCarrier(id: number): void {
        this.loading = true;
        this.carrierService.findById(id).subscribe({
            next: (data: Carrier) => {
                this.carrierForm.patchValue(data);
                this.loading = false;
            },
            error: (err) => {
                console.error(err);
                this.loading = false;
                this.errorMessage = 'Erreur lors du chargement du transporteur';
            }
        });
    }

    onSubmit(): void {
        this.submitted = true;
        if (this.carrierForm.invalid) {
            this.carrierForm.markAllAsTouched();
            return;
        }

        this.loading = true;
        this.errorMessage = '';
        const data = this.carrierForm.value;

        if (this.isEditMode && this.carrierId) {
            this.carrierService.update(this.carrierId, data).subscribe({
                next: () => this.router.navigate(['/admin/carriers']),
                error: (err) => {
                    this.loading = false;
                    this.errorMessage = err.error?.message || 'Erreur lors de la modification du transporteur';
                }
            });
        } else {
            this.carrierService.create(data).subscribe({
                next: () => this.router.navigate(['/admin/carriers']),
                error: (err) => {
                    this.loading = false;
                    this.errorMessage = err.error?.message || 'Erreur lors de la création du transporteur';
                }
            });
        }
    }

    get name() {
        return this.carrierForm.get('name');
    }

    get active() {
        return this.carrierForm.get('active');
    }
}
