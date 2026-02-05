import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../../../services/product.service';
import { Product } from '../../../../../models/product.model';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { ConfirmDialogComponent } from '../../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ToastService } from '../../../../../shared/components/toast/toast.service';

import { ProductStoreService } from '../../../../../services/product-store.service';

@Component({
    selector: 'app-product-list',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule, ModalComponent, ConfirmDialogComponent],
    templateUrl: './product-list.component.html',
    styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
    // Reactive streams from the Store
    products$ = this.store.products$;
    filteredProducts$ = this.store.filteredProducts$;
    loading$ = this.store.loading$;
    searchTerm = '';

    // Modal state (UI specific, keep local)
    showViewModal = false;
    selectedProduct: Product | null = null;
    showDeleteConfirm = false;
    productToDelete: Product | null = null;

    constructor(
        private store: ProductStoreService,
        private productService: ProductService,
        private toastService: ToastService
    ) { }

    ngOnInit(): void {
        this.store.loadProducts();
    }

    onSearchChange(): void {
        this.store.setSearchTerm(this.searchTerm);
    }

    viewProduct(product: Product): void {
        this.selectedProduct = product;
        this.showViewModal = true;
    }

    closeViewModal(): void {
        this.showViewModal = false;
        this.selectedProduct = null;
    }

    confirmDelete(product: Product): void {
        this.productToDelete = product;
        this.showDeleteConfirm = true;
    }

    cancelDelete(): void {
        this.showDeleteConfirm = false;
        this.productToDelete = null;
    }

    deleteProduct(): void {
        if (!this.productToDelete?.id) return;

        this.store.deleteProduct(this.productToDelete.id);
        this.cancelDelete();
    }

    toggleStatus(product: Product): void {
        if (product.active) {
            this.productService.deactivate(product.sku).subscribe({
                next: () => {
                    product.active = false;
                    this.toastService.success('Succès', 'Produit désactivé');
                },
                error: (err) => {
                    console.error('Error deactivating product', err);
                    this.toastService.error('Erreur', 'Impossible de désactiver le produit');
                }
            });
        } else {
            this.toastService.warning('Information', 'Activation non supportée par l\'API');
        }
    }
}
