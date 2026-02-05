import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SalesOrderService } from '../../../../../services/sales-order.service';
import { ClientService } from '../../../../../services/client.service';
import { WarehouseService } from '../../../../../services/warehouse.service';
import { CarrierService } from '../../../../../services/carrier.service';
import { SalesOrderResponse, SalesOrderPage } from '../../../../../models/sales-order.model';
import { Client } from '../../../../../models/client.model';
import { Warehouse } from '../../../../../models/warehouse.model';
import { Carrier } from '../../../../../models/carrier.model';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { ConfirmDialogComponent } from '../../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ToastService } from '../../../../../shared/components/toast/toast.service';

@Component({
    selector: 'app-sales-order-list',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule, ModalComponent, ConfirmDialogComponent],
    templateUrl: './sales-order-list.component.html',
    styleUrl: './sales-order-list.component.css'
})
export class SalesOrderListComponent implements OnInit {
    orders: SalesOrderResponse[] = [];
    filteredOrders: SalesOrderResponse[] = [];
    clients: Client[] = [];
    warehouses: Warehouse[] = [];
    carriers: Carrier[] = [];
    loading = false;

    // Search and filters
    searchTerm = '';
    selectedClientId: number | null = null;
    selectedWarehouseId: number | null = null;
    selectedStatus: string = '';

    // Pagination
    currentPage = 0;
    pageSize = 10;
    totalElements = 0;
    totalPages = 0;

    // View modal
    showViewModal = false;
    selectedOrder: SalesOrderResponse | null = null;

    // Approve modal
    showApproveModal = false;
    orderToApprove: SalesOrderResponse | null = null;
    selectedCarrierId: number | null = null;

    // Delete confirmation
    showDeleteConfirm = false;
    orderToDelete: SalesOrderResponse | null = null;

    constructor(
        private salesOrderService: SalesOrderService,
        private clientService: ClientService,
        private warehouseService: WarehouseService,
        private carrierService: CarrierService,
        private toastService: ToastService
    ) { }

    ngOnInit(): void {
        this.loadData();
    }

    loadData(): void {
        this.loading = true;

        // Load orders with pagination
        this.salesOrderService.findAllPaginated(this.currentPage, this.pageSize).subscribe({
            next: (page: SalesOrderPage) => {
                this.orders = page.content;
                this.totalElements = page.totalElements;
                this.totalPages = page.totalPages;
                this.applyFilters();
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading orders', err);
                // Fallback to non-paginated
                this.salesOrderService.findAll().subscribe({
                    next: (data) => {
                        this.orders = data;
                        this.totalElements = data.length;
                        this.totalPages = Math.ceil(data.length / this.pageSize);
                        this.applyFilters();
                        this.loading = false;
                    },
                    error: () => {
                        this.toastService.error('Erreur', 'Impossible de charger les commandes');
                        this.loading = false;
                    }
                });
            }
        });

        // Load clients for filter
        this.clientService.findAll().subscribe({
            next: (data) => this.clients = data,
            error: (err) => console.error('Error loading clients', err)
        });

        // Load warehouses for filter
        this.warehouseService.findAll().subscribe({
            next: (data) => this.warehouses = data,
            error: (err) => console.error('Error loading warehouses', err)
        });

        // Load carriers for approval
        this.carrierService.findAll().subscribe({
            next: (data) => this.carriers = data,
            error: (err) => console.error('Error loading carriers', err)
        });
    }

    applyFilters(): void {
        let filtered = [...this.orders];

        // Search filter
        if (this.searchTerm) {
            const term = this.searchTerm.toLowerCase();
            filtered = filtered.filter(order =>
                order.id?.toString().includes(term) ||
                (order.clientName?.toLowerCase().includes(term)) ||
                (order.warehouseName?.toLowerCase().includes(term))
            );
        }

        // Client filter
        if (this.selectedClientId) {
            filtered = filtered.filter(order => order.clientId === this.selectedClientId);
        }

        // Warehouse filter
        if (this.selectedWarehouseId) {
            filtered = filtered.filter(order => order.warehouseId === this.selectedWarehouseId);
        }

        // Status filter
        if (this.selectedStatus) {
            filtered = filtered.filter(order => order.status === this.selectedStatus);
        }

        this.filteredOrders = filtered;
    }

    onSearchChange(): void {
        this.applyFilters();
    }

    onFilterChange(): void {
        this.applyFilters();
    }

    clearFilters(): void {
        this.searchTerm = '';
        this.selectedClientId = null;
        this.selectedWarehouseId = null;
        this.selectedStatus = '';
        this.applyFilters();
    }

    // Pagination
    onPageChange(page: number): void {
        this.currentPage = page;
        this.loadData();
    }

    get pagesArray(): number[] {
        return Array(this.totalPages).fill(0).map((x, i) => i);
    }

    // View order
    viewOrder(order: SalesOrderResponse): void {
        this.selectedOrder = order;
        this.showViewModal = true;
    }

    closeViewModal(): void {
        this.showViewModal = false;
        this.selectedOrder = null;
    }

    // Approve order
    openApproveModal(order: SalesOrderResponse): void {
        this.orderToApprove = order;
        this.selectedCarrierId = null;
        this.showApproveModal = true;
    }

    closeApproveModal(): void {
        this.showApproveModal = false;
        this.orderToApprove = null;
        this.selectedCarrierId = null;
    }

    confirmApprove(): void {
        if (!this.orderToApprove?.id || !this.selectedCarrierId) {
            this.toastService.warning('Attention', 'Veuillez sélectionner un transporteur');
            return;
        }

        this.salesOrderService.approve(this.orderToApprove.id, this.selectedCarrierId).subscribe({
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

    // Delete order
    confirmDelete(order: SalesOrderResponse): void {
        this.orderToDelete = order;
        this.showDeleteConfirm = true;
    }

    cancelDelete(): void {
        this.showDeleteConfirm = false;
        this.orderToDelete = null;
    }

    deleteOrder(): void {
        if (!this.orderToDelete?.id) return;

        this.salesOrderService.delete(this.orderToDelete.id).subscribe({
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
        switch (status) {
            case 'APPROVED':
            case 'RESERVED':
                return 'status-approved';
            case 'PENDING':
                return 'status-pending';
            case 'CANCELLED':
                return 'status-cancelled';
            case 'SHIPPED':
                return 'status-shipped';
            case 'DELIVERED':
                return 'status-shipped'; // Reuse shipped style or default
            default: return 'status-default';
        }
    }

    getStatusLabel(status: string): string {
        switch (status) {
            case 'APPROVED': return 'Approuvée';
            case 'RESERVED': return 'Réservée';
            case 'PENDING': return 'En attente';
            case 'CANCELLED': return 'Annulée';
            case 'SHIPPED': return 'Expédiée';
            case 'DELIVERED': return 'Livrée';
            default: return status;
        }
    }

    getTotalQuantity(order: SalesOrderResponse): number {
        const lines = order.salesOrderLineDtoResponses || order.salesOrderLineDTOS || [];
        return lines.reduce((sum, line) => sum + line.quantity, 0);
    }

    getTotalAmount(order: SalesOrderResponse): number {
        const lines = order.salesOrderLineDtoResponses || order.salesOrderLineDTOS || [];
        return lines.reduce((sum, line) => sum + (line.quantity * line.price), 0);
    }

    hasActiveFilters(): boolean {
        return !!(this.searchTerm || this.selectedClientId || this.selectedWarehouseId || this.selectedStatus);
    }
}
