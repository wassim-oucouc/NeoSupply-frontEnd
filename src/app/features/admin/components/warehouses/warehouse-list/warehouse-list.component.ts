import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { WarehouseService } from '../../../../../services/warehouse.service';
import { Warehouse } from '../../../../../models/warehouse.model';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { ConfirmDialogComponent } from '../../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ToastService } from '../../../../../shared/components/toast/toast.service';

@Component({
    selector: 'app-warehouse-list',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule, ModalComponent, ConfirmDialogComponent],
    templateUrl: './warehouse-list.component.html',
    styleUrl: './warehouse-list.component.css'
})
export class WarehouseListComponent implements OnInit {
    warehouses: Warehouse[] = [];
    filteredWarehouses: Warehouse[] = [];
    loading = false;
    searchTerm = '';

    // Modal state
    showViewModal = false;
    selectedWarehouse: Warehouse | null = null;

    // Confirm dialog state
    showDeleteConfirm = false;
    warehouseToDelete: Warehouse | null = null;

    constructor(
        private warehouseService: WarehouseService,
        private toastService: ToastService
    ) { }

    ngOnInit(): void {
        this.loadWarehouses();
    }

    loadWarehouses(): void {
        this.loading = true;
        this.warehouseService.findAll().subscribe({
            next: (data: Warehouse[]) => {
                this.warehouses = data;
                this.filteredWarehouses = data;
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading warehouses', err);
                this.toastService.error('Erreur', 'Impossible de charger les entrepôts');
                this.loading = false;
            }
        });
    }

    filterWarehouses(): void {
        const term = this.searchTerm.toLowerCase();
        this.filteredWarehouses = this.warehouses.filter(warehouse =>
            warehouse.name.toLowerCase().includes(term) ||
            warehouse.code.toLowerCase().includes(term) ||
            warehouse.location.toLowerCase().includes(term)
        );
    }

    viewWarehouse(warehouse: Warehouse): void {
        this.selectedWarehouse = warehouse;
        this.showViewModal = true;
    }

    closeViewModal(): void {
        this.showViewModal = false;
        this.selectedWarehouse = null;
    }

    confirmDelete(warehouse: Warehouse): void {
        this.warehouseToDelete = warehouse;
        this.showDeleteConfirm = true;
    }

    cancelDelete(): void {
        this.showDeleteConfirm = false;
        this.warehouseToDelete = null;
    }

    deleteWarehouse(): void {
        if (!this.warehouseToDelete?.id) return;

        this.warehouseService.delete(this.warehouseToDelete.id).subscribe({
            next: () => {
                this.toastService.success('Succès', 'Entrepôt supprimé avec succès');
                this.loadWarehouses();
                this.cancelDelete();
            },
            error: (err) => {
                console.error('Error deleting warehouse', err);
                this.toastService.error('Erreur', 'Impossible de supprimer l\'entrepôt');
                this.cancelDelete();
            }
        });
    }
}
