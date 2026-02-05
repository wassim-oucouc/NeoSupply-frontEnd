import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { InventoryService } from '../../../../../services/inventory.service';
import { ProductService } from '../../../../../services/product.service';
import { WarehouseService } from '../../../../../services/warehouse.service';
import { SupplierService } from '../../../../../services/supplier.service';
import { InventoryResponse } from '../../../../../models/inventory.model';
import { Product } from '../../../../../models/product.model';
import { Warehouse } from '../../../../../models/warehouse.model';
import { Supplier } from '../../../../../models/supplier.model';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { ConfirmDialogComponent } from '../../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ToastService } from '../../../../../shared/components/toast/toast.service';

@Component({
    selector: 'app-inventory-list',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule, ModalComponent, ConfirmDialogComponent],
    templateUrl: './inventory-list.component.html',
    styleUrl: './inventory-list.component.css'
})
export class InventoryListComponent implements OnInit {
    inventories: InventoryResponse[] = [];
    filteredInventories: InventoryResponse[] = [];
    products: Product[] = [];
    warehouses: Warehouse[] = [];
    suppliers: Supplier[] = [];
    loading = false;

    // Search and filters
    searchTerm = '';
    selectedProductId: number | null = null;
    selectedWarehouseId: number | null = null;
    selectedSupplierId: number | null = null;

    // Modal state
    showViewModal = false;
    selectedInventory: InventoryResponse | null = null;

    // Transform quantity modal
    showTransformModal = false;
    transformInventory: InventoryResponse | null = null;
    transformAmount = 0;

    // Confirm dialog state
    showDeleteConfirm = false;
    inventoryToDelete: InventoryResponse | null = null;

    constructor(
        private inventoryService: InventoryService,
        private productService: ProductService,
        private warehouseService: WarehouseService,
        private supplierService: SupplierService,
        private toastService: ToastService
    ) { }

    ngOnInit(): void {
        this.loadData();
    }

    loadData(): void {
        this.loading = true;

        // Load inventories
        this.inventoryService.findAll().subscribe({
            next: (data) => {
                this.inventories = data;
                this.applyFilters();
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading inventories', err);
                this.toastService.error('Erreur', 'Impossible de charger les inventaires');
                this.loading = false;
            }
        });

        // Load products for filter
        this.productService.findAll().subscribe({
            next: (data) => this.products = data,
            error: (err) => console.error('Error loading products', err)
        });

        // Load warehouses for filter
        this.warehouseService.findAll().subscribe({
            next: (data) => this.warehouses = data,
            error: (err) => console.error('Error loading warehouses', err)
        });

        // Load suppliers for filter
        this.supplierService.findAll().subscribe({
            next: (data) => this.suppliers = data,
            error: (err) => console.error('Error loading suppliers', err)
        });
    }

    applyFilters(): void {
        let filtered = [...this.inventories];

        // Search filter
        if (this.searchTerm) {
            const term = this.searchTerm.toLowerCase();
            filtered = filtered.filter(inv =>
                (inv.productDtoResponse?.name?.toLowerCase().includes(term)) ||
                (inv.productDtoResponse?.sku?.toLowerCase().includes(term)) ||
                (inv.warehouseDtoResponse?.name?.toLowerCase().includes(term)) ||
                (inv.warehouseDtoResponse?.code?.toLowerCase().includes(term)) ||
                (inv.productName?.toLowerCase().includes(term)) ||
                (inv.productSku?.toLowerCase().includes(term))
            );
        }

        // Product filter
        if (this.selectedProductId) {
            filtered = filtered.filter(inv => inv.productDtoResponse?.id === this.selectedProductId);
        }

        // Warehouse filter
        if (this.selectedWarehouseId) {
            filtered = filtered.filter(inv => inv.warehouseDtoResponse?.id === this.selectedWarehouseId);
        }

        // Supplier filter
        if (this.selectedSupplierId) {
            filtered = filtered.filter(inv => inv.supplierId === this.selectedSupplierId);
        }

        this.filteredInventories = filtered;
    }

    onSearchChange(): void {
        this.applyFilters();
    }

    onFilterChange(): void {
        this.applyFilters();
    }

    clearFilters(): void {
        this.searchTerm = '';
        this.selectedProductId = null;
        this.selectedWarehouseId = null;
        this.selectedSupplierId = null;
        this.applyFilters();
    }

    viewInventory(inventory: InventoryResponse): void {
        this.selectedInventory = inventory;
        this.showViewModal = true;
    }

    closeViewModal(): void {
        this.showViewModal = false;
        this.selectedInventory = null;
    }

    // Transform quantity modal
    openTransformModal(inventory: InventoryResponse): void {
        this.transformInventory = inventory;
        this.transformAmount = 0;
        this.showTransformModal = true;
    }

    closeTransformModal(): void {
        this.showTransformModal = false;
        this.transformInventory = null;
        this.transformAmount = 0;
    }

    confirmTransform(): void {
        if (!this.transformInventory || this.transformAmount <= 0) return;
        if (this.transformAmount > this.transformInventory.quantityReserved) {
            this.toastService.error('Erreur', 'La quantité à transformer dépasse la quantité réservée');
            return;
        }

        const newOnHand = this.transformInventory.quantityOnHand + this.transformAmount;
        const newReserved = this.transformInventory.quantityReserved - this.transformAmount;

        this.inventoryService.transformQuantity(
            this.transformInventory.productDtoResponse?.id,
            newOnHand,
            newReserved
        ).subscribe({
            next: () => {
                this.toastService.success('Succès', 'Quantité transformée avec succès');
                this.loadData();
                this.closeTransformModal();
            },
            error: (err) => {
                console.error('Error transforming quantity', err);
                this.toastService.error('Erreur', 'Impossible de transformer la quantité');
            }
        });
    }

    // Delete functionality
    confirmDelete(inventory: InventoryResponse): void {
        this.inventoryToDelete = inventory;
        this.showDeleteConfirm = true;
    }

    cancelDelete(): void {
        this.showDeleteConfirm = false;
        this.inventoryToDelete = null;
    }

    deleteInventory(): void {
        if (!this.inventoryToDelete?.id) return;

        this.inventoryService.delete(this.inventoryToDelete.id).subscribe({
            next: () => {
                this.toastService.success('Succès', 'Inventaire supprimé avec succès');
                this.loadData();
                this.cancelDelete();
            },
            error: (err) => {
                console.error('Error deleting inventory', err);
                this.toastService.error('Erreur', 'Impossible de supprimer l\'inventaire');
                this.cancelDelete();
            }
        });
    }

    getStockStatus(inventory: InventoryResponse): string {
        const available = inventory.quantityOnHand - inventory.quantityReserved;
        if (available <= 0) return 'out-of-stock';
        if (available < 10) return 'low-stock';
        return 'in-stock';
    }

    getStockLabel(inventory: InventoryResponse): string {
        const available = inventory.quantityOnHand - inventory.quantityReserved;
        if (available <= 0) return 'Rupture';
        if (available < 10) return 'Stock faible';
        return 'En stock';
    }

    getAvailableQuantity(inventory: InventoryResponse): number {
        return inventory.quantityOnHand - inventory.quantityReserved;
    }
}
