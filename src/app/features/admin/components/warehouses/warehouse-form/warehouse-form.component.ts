import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { WarehouseService } from '../../../../../services/warehouse.service';
import { Warehouse } from '../../../../../models/warehouse.model';

@Component({
    selector: 'app-warehouse-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './warehouse-form.component.html',
    styles: []
})
export class WarehouseFormComponent implements OnInit {
    warehouseForm: FormGroup;
    isEditMode = false;
    warehouseId?: number;
    loading = false;
    submitted = false;
    errorMessage = '';

    constructor(
        private fb: FormBuilder,
        private warehouseService: WarehouseService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.warehouseForm = this.fb.group({
            code: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
            name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
            location: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(200)]]
        });
    }

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.warehouseId = +params['id'];
                this.loadWarehouse(this.warehouseId);
            }
        });
    }

    loadWarehouse(id: number): void {
        this.loading = true;
        this.warehouseService.findById(id).subscribe({
            next: (data: Warehouse) => {
                this.warehouseForm.patchValue(data);
                this.loading = false;
            },
            error: (err) => {
                console.error(err);
                this.loading = false;
                this.errorMessage = 'Erreur lors du chargement de l\'entrepôt';
            }
        });
    }

    onSubmit(): void {
        this.submitted = true;
        if (this.warehouseForm.invalid) {
            this.warehouseForm.markAllAsTouched();
            return;
        }

        this.loading = true;
        this.errorMessage = '';
        const data = this.warehouseForm.value;

        if (this.isEditMode && this.warehouseId) {
            this.warehouseService.update(this.warehouseId, data).subscribe({
                next: () => this.router.navigate(['/admin/warehouses']),
                error: (err) => {
                  console.error(err)
                    this.loading = false;
                    this.errorMessage = err.error?.message || 'Erreur lors de la modification de l\'entrepôt';
                }
            });
        } else {
            this.warehouseService.create(data).subscribe({
                next: () => this.router.navigate(['/admin/warehouses']),
                error: (err) => {
                  console.error(err)
                  this.loading = false;
                    this.errorMessage = err.error?.message || 'Erreur lors de la création de l\'entrepôt';
                }
            });
        }
    }

    get code() {
        return this.warehouseForm.get('code');
    }

    get name() {
        return this.warehouseForm.get('name');
    }

    get location() {
        return this.warehouseForm.get('location');
    }
}
