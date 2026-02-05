import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PurchaseOrderService } from '../../../../../services/purchase-order.service';
import { SupplierService } from '../../../../../services/supplier.service';
import { ProductService } from '../../../../../services/product.service';

import { ToastService } from '../../../../../shared/components/toast/toast.service';

@Component({
    selector: 'app-purchase-order-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './purchase-order-form.component.html',
    styles: []
})
export class PurchaseOrderFormComponent implements OnInit {
    orderForm: FormGroup;
    suppliers: any[] = [];
    products: any[] = [];
    loading = false;
    submitted = false;

    constructor(
        private fb: FormBuilder,
        private purchaseOrderService: PurchaseOrderService,
        private supplierService: SupplierService,
        private productService: ProductService,
        private toastService: ToastService,
        private router: Router
    ) {
        this.orderForm = this.fb.group({
            supplierId: ['', Validators.required],
            items: this.fb.array([])
        });
    }

    ngOnInit(): void {
        this.loadSuppliers();
        this.loadProducts();
        this.addItem(); // Start with one empty item
    }

    get items() {
        return this.orderForm.get('items') as FormArray;
    }

    loadSuppliers(): void {
        this.supplierService.findAll().subscribe(data => this.suppliers = data);
    }

    loadProducts(): void {
        this.productService.findAll().subscribe(data => this.products = data);
    }

    addItem(): void {
        const itemGroup = this.fb.group({
            productId: ['', Validators.required],
            quantity: [1, [Validators.required, Validators.min(1)]],
            unitPrice: [0, [Validators.required, Validators.min(0)]],
            quantityToOrder: [0, [Validators.required, Validators.min(0)]]
        });
        this.items.push(itemGroup);
    }

    removeItem(index: number): void {
        this.items.removeAt(index);
    }

    onSubmit(): void {
        this.submitted = true;
        if (this.orderForm.invalid) {
            return;
        }

        this.loading = true;
        const formValue = this.orderForm.value;

        // Map the form data to the EXACT JSON structure provided by the user
        const orderData = {
            orderDate: new Date().toISOString().split('.')[0],
            supplierId: Number(formValue.supplierId),
            purchaseOrderLineDTOList: formValue.items.map((item: any) => ({
                quantity: Number(item.quantity),
                unitPrice: Number(item.unitPrice),
                quantityToOrder: Number(item.quantityToOrder),
                productId: Number(item.productId)
            }))
        };

        this.purchaseOrderService.create(orderData as any).subscribe({
            next: () => {
                this.loading = false;
                this.toastService.success('Succès', 'Commande d\'achat créée avec succès');
                this.router.navigate(['/admin/purchase-orders']);
            },
            error: (err) => {
                console.error('Error creating order', err);
                this.loading = false;
                const errorMsg = err.error?.message || 'Une erreur est survenue lors de la création de la commande';
                this.toastService.error('Erreur (409)', errorMsg);
            }
        });
    }
}
