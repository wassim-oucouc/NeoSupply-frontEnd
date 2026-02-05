import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PurchaseOrderService } from '../../../../../services/purchase-order.service';
import { WarehouseService } from '../../../../../services/warehouse.service';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { ConfirmDialogComponent } from '../../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ToastService } from '../../../../../shared/components/toast/toast.service';
import { Warehouse } from '../../../../../models/warehouse.model';
import { PurchaseOrderResponse } from '../../../../../models/purchase-order.model';

@Component({
    selector: 'app-purchase-order-list',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule, ModalComponent, ConfirmDialogComponent],
    templateUrl: './purchase-order-list.component.html',
    styleUrl: './purchase-order-list.component.css'
})
export class PurchaseOrderListComponent implements OnInit {
    orders: PurchaseOrderResponse[] = [];
    filteredOrders: PurchaseOrderResponse[] = [];
    warehouses: Warehouse[] = [];
    loading = false;

    // Filters
    searchTerm = '';
    selectedStatus = '';

    // Pagination
    currentPage = 0;
    pageSize = 10;
    totalPages = 0;

    // View modal
    showViewModal = false;
    selectedOrder: PurchaseOrderResponse | null = null;

    // Approve modal
    showApproveModal = false;
    orderToApprove: PurchaseOrderResponse | null = null;
    selectedWarehouseId: number | null = null;

    // Cancel confirmation
    showCancelConfirm = false;
    orderToCancel: PurchaseOrderResponse | null = null;

    // Delete confirmation
    showDeleteConfirm = false;
    orderToDelete: PurchaseOrderResponse | null = null;

    constructor(
        private purchaseOrderService: PurchaseOrderService,
        private warehouseService: WarehouseService,
        private toastService: ToastService
    ) { }

    ngOnInit(): void {
        this.loadData();
    }

    loadData(): void {
        this.loading = true;

        // Load purchase orders
        this.purchaseOrderService.findAll().subscribe({
            next: (data: PurchaseOrderResponse[]) => {
                this.orders = data;
                this.applyFilters();
                this.loading = false;
            },
            error: (err: any) => {
                console.error('Error loading purchase orders', err);
                this.toastService.error('Erreur', 'Impossible de charger les commandes d\'achat');
                this.loading = false;
            }
        });

        // Load warehouses for approval
        this.warehouseService.findAll().subscribe({
            next: (data) => this.warehouses = data,
            error: (err) => console.error('Error loading warehouses', err)
        });
    }

    applyFilters(): void {
        let filtered = [...this.orders];

        // Search filter
        if (this.searchTerm) {
            const term = this.searchTerm.toLowerCase();
            filtered = filtered.filter(order =>
                order.id?.toString().includes(term) ||
                (order.supplierDtoResponse?.name?.toLowerCase().includes(term))
            );
        }

        // Status filter
        if (this.selectedStatus) {
            filtered = filtered.filter(order => order.status === this.selectedStatus);
        }

        this.filteredOrders = filtered;
        this.totalPages = Math.ceil(this.filteredOrders.length / this.pageSize);
    }

    formatDate(date: any): string {
        if (!date) return '-';
        if (Array.isArray(date)) {
            // Backend returns [YYYY, MM, DD]
            const [year, month, day] = date;
            return `${day.toString().padStart(2, '0')}/${month.toString().padStart(2, '0')}/${year}`;
        }
        return new Date(date).toLocaleDateString();
    }

    onSearchChange(): void {
        this.applyFilters();
    }

    onFilterChange(): void {
        this.applyFilters();
    }

    clearFilters(): void {
        this.searchTerm = '';
        this.selectedStatus = '';
        this.applyFilters();
    }

    // Pagination
    get paginatedOrders(): PurchaseOrderResponse[] {
        const start = this.currentPage * this.pageSize;
        return this.filteredOrders.slice(start, start + this.pageSize);
    }

    onPageChange(page: number): void {
        this.currentPage = page;
    }

    get pagesArray(): number[] {
        return Array(this.totalPages).fill(0).map((x, i) => i);
    }

    // View order
    viewOrder(order: PurchaseOrderResponse): void {
        this.selectedOrder = order;
        this.showViewModal = true;
    }

    closeViewModal(): void {
        this.showViewModal = false;
        this.selectedOrder = null;
    }

    // Approve order
    openApproveModal(order: PurchaseOrderResponse): void {
        this.orderToApprove = order;
        this.selectedWarehouseId = null;
        this.showApproveModal = true;
    }

    closeApproveModal(): void {
        this.showApproveModal = false;
        this.orderToApprove = null;
        this.selectedWarehouseId = null;
    }

    confirmApprove(): void {
        if (!this.orderToApprove?.id || !this.selectedWarehouseId) {
            this.toastService.warning('Attention', 'Veuillez sélectionner un entrepôt');
            return;
        }

        this.purchaseOrderService.approve(this.orderToApprove.id, this.selectedWarehouseId).subscribe({
            next: () => {
                this.toastService.success('Succès', 'Commande approuvée avec succès');
                this.loadData();
                this.closeApproveModal();
            },
            error: (err) => {
                console.error('Error approving order', err);
                this.toastService.error('Erreur', 'Impossible d\'approuver la commande');
            }
        });
    }

    // Cancel order
    confirmCancel(order: PurchaseOrderResponse): void {
        this.orderToCancel = order;
        this.showCancelConfirm = true;
    }

    closeCancelConfirm(): void {
        this.showCancelConfirm = false;
        this.orderToCancel = null;
    }

    cancelOrder(): void {
        if (!this.orderToCancel?.id) return;

        this.purchaseOrderService.cancel(this.orderToCancel.id).subscribe({
            next: () => {
                this.toastService.success('Succès', 'Commande annulée avec succès');
                this.loadData();
                this.closeCancelConfirm();
            },
            error: (err) => {
                console.error('Error cancelling order', err);
                this.toastService.error('Erreur', 'Impossible d\'annuler la commande');
                this.closeCancelConfirm();
            }
        });
    }

    // Delete order
    confirmDelete(order: PurchaseOrderResponse): void {
        this.orderToDelete = order;
        this.showDeleteConfirm = true;
    }

    cancelDelete(): void {
        this.showDeleteConfirm = false;
        this.orderToDelete = null;
    }

    deleteOrder(): void {
        if (!this.orderToDelete?.id) return;

        this.purchaseOrderService.delete(this.orderToDelete.id).subscribe({
            next: () => {
                this.toastService.success('Succès', 'Commande supprimée avec succès');
                this.loadData();
                this.cancelDelete();
            },
            error: (err) => {
                console.error('Error deleting order', err);
                this.toastService.error('Erreur', 'Impossible de supprimer la commande');
                this.cancelDelete();
            }
        });
    }

    // Status helpers
    getStatusBadgeClass(status: string): string {
        if (!status) return 'status-default';
        const s = status.toUpperCase();
        switch (s) {
            case 'APPROVED': return 'status-approved';
            case 'PENDING': return 'status-pending';
            case 'CANCELLED': return 'status-cancelled';
            case 'RECEIVED': return 'status-received';
            default: return 'status-default';
        }
    }

    getStatusLabel(status: string): string {
        if (!status) return '-';
        const s = status.toUpperCase();
        switch (s) {
            case 'APPROVED': return 'Approuvée';
            case 'PENDING': return 'En attente';
            case 'CANCELLED': return 'Annulée';
            case 'RECEIVED': return 'Reçue';
            default: return status;
        }
    }

    getTotalQuantity(order: PurchaseOrderResponse): number {
        return order.purchaseOrderLineDtoResponseList?.reduce((sum, line) => sum + line.quantity, 0) || 0;
    }

    getTotalAmount(order: PurchaseOrderResponse): number {
        return order.purchaseOrderLineDtoResponseList?.reduce((sum, line) => sum + (line.quantity * (line.unitPrice || 0)), 0) || 0;
    }

    hasActiveFilters(): boolean {
        return !!(this.searchTerm || this.selectedStatus);
    }
}
