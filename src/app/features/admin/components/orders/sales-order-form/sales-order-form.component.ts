import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SalesOrderService } from '../../../../../services/sales-order.service';
import { ProductService } from '../../../../../services/product.service';

@Component({
    selector: 'app-sales-order-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './sales-order-form.component.html',
    styles: []
})
export class SalesOrderFormComponent implements OnInit {
    orderForm: FormGroup;
    products: any[] = [];
    loading = false;
    submitted = false;

    constructor(
        private fb: FormBuilder,
        private salesOrderService: SalesOrderService,
        private productService: ProductService,
        private router: Router
    ) {
        this.orderForm = this.fb.group({
            customerName: ['', Validators.required],
            shippingAddress: ['', Validators.required],
            items: this.fb.array([])
        });
    }

    ngOnInit(): void {
        this.loadProducts();
        this.addItem();
    }

    get items() {
        return this.orderForm.get('items') as FormArray;
    }

    loadProducts(): void {
        this.productService.findAll().subscribe(data => this.products = data);
    }

    addItem(): void {
        const itemGroup = this.fb.group({
            productId: ['', Validators.required],
            quantity: [1, [Validators.required, Validators.min(1)]]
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
        const orderData = this.orderForm.value;

        this.salesOrderService.create(orderData).subscribe({
            next: () => {
                this.loading = false;
                this.router.navigate(['/admin/sales-orders']);
            },
            error: (err) => {
                console.error('Error creating sales order', err);
                this.loading = false;
            }
        });
    }
}
