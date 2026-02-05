import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../../../../services/product.service';
import { SalesOrderService } from '../../../../../services/sales-order.service';
import { AuthServiceService } from '../../../../../services/auth-service.service';
import { WarehouseService } from '../../../../../services/warehouse.service';
import { ToastService } from '../../../../../shared/components/toast/toast.service';

import { ModalComponent } from '../../../../../shared/components/modal/modal.component';

@Component({
    selector: 'app-order-create',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink, ModalComponent],
    templateUrl: './order-create.component.html',
    styleUrl: './order-create.component.css'
})
export class OrderCreateComponent implements OnInit {
    products: any[] = [];
    warehouses: any[] = [];
    selectedWarehouseId: number | null = null;
    basket: any[] = [];
    loading = false;
    submitting = false;
    searchTerm = '';

    // Quick View
    showProductModal = false;
    selectedProduct: any = null;

    constructor(
        private productService: ProductService,
        private salesOrderService: SalesOrderService,
        private authService: AuthServiceService,
        private warehouseService: WarehouseService,
        private toastService: ToastService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.loadProducts();
        this.loadWarehouses();
    }

    loadProducts(): void {
        this.loading = true;
        this.productService.findAll().subscribe({
            next: (data) => {
                this.products = data.filter((p: any) => p.active);
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading products', err);
                this.loading = false;
            }
        });
    }

    loadWarehouses(): void {
        console.log('Loading warehouses...');
        this.warehouseService.findAll().subscribe({
            next: (data) => {
                console.log('Warehouses response:', data);
                // Handle both flat array and paginated response
                this.warehouses = Array.isArray(data) ? data : (data?.content || []);
                console.log('Set warehouses to:', this.warehouses);

                if (this.warehouses.length > 0) {
                    this.selectedWarehouseId = this.warehouses[0].id;
                } else {
                    console.warn('No warehouses found in the system!');
                }
            },
            error: (err) => {
                console.error('Error loading warehouses:', err);
                this.toastService.error('Erreur', 'Impossible de charger les entrepôts');
            }
        });
    }

    get filteredProducts(): any[] {
        if (!this.searchTerm) return this.products;
        const term = this.searchTerm.toLowerCase();
        return this.products.filter(p =>
            p.name.toLowerCase().includes(term) ||
            p.sku.toLowerCase().includes(term)
        );
    }

    addToBasket(product: any): void {
        const existing = this.basket.find(p => p.id === product.id);
        if (existing) {
            existing.quantity++;
        } else {
            this.basket.push({
                ...product,
                quantity: 1
            });
        }
        this.toastService.success('Ajouté', `${product.name} ajouté au panier`);
    }

    openQuickView(product: any): void {
        this.selectedProduct = product;
        this.showProductModal = true;
    }

    closeQuickView(): void {
        this.showProductModal = false;
        this.selectedProduct = null;
    }

    addToBasketFromModal(): void {
        if (this.selectedProduct) {
            this.addToBasket(this.selectedProduct);
            this.closeQuickView();
        }
    }

    removeFromBasket(productId: number): void {
        this.basket = this.basket.filter(p => p.id !== productId);
    }

    incrementQty(item: any): void {
        item.quantity++;
    }

    decrementQty(item: any): void {
        if (item.quantity > 1) {
            item.quantity--;
        }
    }

    getTotal(): number {
        return this.basket.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    onSubmit(): void {
        if (this.basket.length === 0) {
            this.toastService.warning('Panier vide', 'Veuillez ajouter au moins un produit');
            return;
        }

        if (!this.selectedWarehouseId) {
            this.toastService.warning('Entrepôt requis', 'Veuillez sélectionner un entrepôt');
            return;
        }

        const user = this.authService.getCurrentUser();
        if (!user || !user.id) {
            this.toastService.error('Erreur', 'Utilisateur non identifié. Veuillez vous reconnecter.');
            return;
        }

        this.submitting = true;
        const orderData = {
            createdAt: new Date().toISOString(),
            clientId: user.id,
            warehouseId: this.selectedWarehouseId,
            salesOrderLineDTOS: this.basket.map(item => ({
                productId: item.id,
                quantity: item.quantity,
                quantityToOrder: item.quantity,
                price: item.price
            }))
        };

        this.salesOrderService.create(orderData as any).subscribe({
            next: () => {
                this.toastService.success('Succès', 'Votre commande a été créée avec succès');
                this.router.navigate(['/client/orders']);
            },
            error: (err) => {
                console.error('Error creating order', err);
                this.toastService.error('Erreur', 'Impossible de créer la commande. Vérifiez votre connexion.');
                this.submitting = false;
            }
        });
    }
}
