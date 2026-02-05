import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { InventoryService } from '../../../../../services/inventory.service';
import { ProductService } from '../../../../../services/product.service';
import { WarehouseService } from '../../../../../services/warehouse.service';
import { Inventory } from '../../../../../models/inventory.model';
import { Product } from '../../../../../models/product.model';
import { Warehouse } from '../../../../../models/warehouse.model';
import { ToastService } from '../../../../../shared/components/toast/toast.service';

@Component({
    selector: 'app-inventory-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './inventory-form.component.html',
    styleUrl: './inventory-form.component.css'
})
export class InventoryFormComponent implements OnInit {
    inventoryForm: FormGroup;
    isEditMode = false;
    inventoryId?: number;
    loading = false;
    submitted = false;

    products: Product[] = [];
    warehouses: Warehouse[] = [];
    loadingProducts = true;
    loadingWarehouses = true;

    constructor(
        private fb: FormBuilder,
        private inventoryService: InventoryService,
        private productService: ProductService,
        private warehouseService: WarehouseService,
        private toastService: ToastService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.inventoryForm = this.fb.group({
            productId: [null, Validators.required],
            warehouseId: [null, Validators.required],
            quantityOnHand: [0, [Validators.required, Validators.min(0)]],
            quantityReserved: [0, [Validators.required, Validators.min(0)]]
        });
    }

    ngOnInit(): void {
        this.loadProducts();
        this.loadWarehouses();

        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.inventoryId = +params['id'];
                this.loadInventory(this.inventoryId);
            }
        });
    }

    loadProducts(): void {
        this.loadingProducts = true;
        this.productService.findAll().subscribe({
            next: (data) => {
                this.products = data.filter((p: Product) => p.active);
                this.loadingProducts = false;
            },
            error: (err) => {
                console.error('Error loading products', err);
                this.loadingProducts = false;
            }
        });
    }

    loadWarehouses(): void {
        this.loadingWarehouses = true;
        this.warehouseService.findAll().subscribe({
            next: (data) => {
                this.warehouses = data;
                this.loadingWarehouses = false;
            },
            error: (err) => {
                console.error('Error loading warehouses', err);
                this.loadingWarehouses = false;
            }
        });
    }

    loadInventory(id: number): void {
        this.loading = true;
        this.inventoryService.findById(id).subscribe({
            next: (inventory) => {
                this.inventoryForm.patchValue({
                    productId: inventory.productDtoResponse?.id,
                    warehouseId: inventory.warehouseDtoResponse?.id,
                    quantityOnHand: inventory.quantityOnHand,
                    quantityReserved: inventory.quantityReserved
                });
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading inventory', err);
                this.toastService.error('Erreur', 'Impossible de charger l\'inventaire');
                this.loading = false;
                this.router.navigate(['/admin/inventories']);
            }
        });
    }

    onSubmit(): void {
        this.submitted = true;
        if (this.inventoryForm.invalid) {
            return;
        }

        // Validate that reserved <= onHand
        const formValue = this.inventoryForm.value;
        if (formValue.quantityReserved > formValue.quantityOnHand) {
            this.toastService.error('Erreur', 'La quantité réservée ne peut pas dépasser la quantité en stock');
            return;
        }

        this.loading = true;
        const inventoryData: Inventory = {
            productId: formValue.productId,
            warehouseId: formValue.warehouseId,
            quantityOnHand: formValue.quantityOnHand,
            quantityReserved: formValue.quantityReserved
        };

        if (this.isEditMode && this.inventoryId) {
            this.inventoryService.update(this.inventoryId, inventoryData).subscribe({
                next: () => {
                    this.toastService.success('Succès', 'Inventaire mis à jour avec succès');
                    this.loading = false;
                    this.router.navigate(['/admin/inventories']);
                },
                error: (err) => {
                    console.error('Error updating inventory', err);
                    this.toastService.error('Erreur', 'Impossible de mettre à jour l\'inventaire');
                    this.loading = false;
                }
            });
        } else {
            this.inventoryService.create(inventoryData).subscribe({
                next: () => {
                    this.toastService.success('Succès', 'Inventaire créé avec succès');
                    this.loading = false;
                    this.router.navigate(['/admin/inventories']);
                },
                error: (err) => {
                    console.error('Error creating inventory', err);
                    this.toastService.error('Erreur', 'Impossible de créer l\'inventaire');
                    this.loading = false;
                }
            });
        }
    }

    get isLoadingDropdowns(): boolean {
        return this.loadingProducts || this.loadingWarehouses;
    }
}
