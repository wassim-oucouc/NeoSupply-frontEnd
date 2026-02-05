import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SalesOrderService } from '../../../../services/sales-order.service';
import { AuthServiceService } from '../../../../services/auth-service.service';
import { SalesOrder, SalesOrderResponse } from '../../../../models/sales-order.model';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ToastService } from '../../../../shared/components/toast/toast.service';

@Component({
    selector: 'app-my-orders',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule, ModalComponent, ConfirmDialogComponent],
    templateUrl: './my-orders.component.html',
    styleUrl: './my-orders.component.css'
})
export class MyOrdersComponent implements OnInit {
    orders: SalesOrderResponse[] = [];
    filteredOrders: SalesOrderResponse[] = [];
    loading = true;
    error = '';
    searchTerm = '';
    selectedStatus = 'ALL';

    currentPage = 1;
    pageSize = 10;
    totalPages = 0;

    // View modal
    showViewModal = false;
    selectedOrder: SalesOrderResponse | null = null;

    // Cancel confirmation
    showCancelConfirm = false;
    orderToCancel: SalesOrderResponse | null = null;

    constructor(
        private salesOrderService: SalesOrderService,
        private authService: AuthServiceService,
        private toastService: ToastService
    ) { }

    ngOnInit(): void {
        this.loadOrders();
    }

    loadOrders(): void {
        const user = this.authService.getCurrentUser();
        console.log('=== MY ORDERS - Loading Data ===');
        console.log('Current user:', user);

        if (!user || !user.id) {
            console.error('User ID not found. User object:', user);

            // Try to re-decode the token
            const token = localStorage.getItem('auth_token');
            if (token) {
                console.log('Attempting to re-authenticate...');
                setTimeout(() => {
                    const retryUser = this.authService.getCurrentUser();
                    if (retryUser && retryUser.id) {
                        console.log('Successfully retrieved user ID on retry:', retryUser.id);
                        this.fetchOrdersForUser(retryUser.id);
                    } else {
                        this.error = 'Utilisateur non identifié. Veuillez vous reconnecter.';
                        this.loading = false;
                    }
                }, 100);
            } else {
                this.error = 'Utilisateur non identifié. Veuillez vous reconnecter.';
                this.loading = false;
            }
            return;
        }

        this.fetchOrdersForUser(user.id);
    }

    private fetchOrdersForUser(userId: number): void {
        this.salesOrderService.findByClientId(userId).subscribe({
            next: (orders: SalesOrderResponse[]) => {
                console.log('Orders loaded successfully:', orders.length);
                this.orders = orders;
                this.applyFilters();
                this.loading = false;
            },
            error: (err) => {
                this.error = 'Erreur lors du chargement des commandes';
                this.loading = false;
                console.error('Error loading orders:', err);
            }
        });
    }

    applyFilters(): void {
        let filtered = [...this.orders];

        if (this.selectedStatus !== 'ALL') {
            filtered = filtered.filter(o => o.status === this.selectedStatus);
        }

        if (this.searchTerm) {
            const term = this.searchTerm.toLowerCase();
            filtered = filtered.filter(o =>
                o.id?.toString().includes(term)
            );
        }

        this.filteredOrders = filtered;
        this.totalPages = Math.ceil(this.filteredOrders.length / this.pageSize);
        this.currentPage = 1;
    }

    get paginatedOrders(): SalesOrderResponse[] {
        const start = (this.currentPage - 1) * this.pageSize;
        const end = start + this.pageSize;
        return this.filteredOrders.slice(start, end);
    }

    onSearchChange(event: any): void {
        this.searchTerm = event.target.value;
        this.applyFilters();
    }

    onStatusChange(event: any): void {
        this.selectedStatus = event.target.value;
        this.applyFilters();
    }

    nextPage(): void {
        if (this.currentPage < this.totalPages) {
            this.currentPage++;
        }
    }

    previousPage(): void {
        if (this.currentPage > 1) {
            this.currentPage--;
        }
    }

    // View order details
    viewOrder(order: SalesOrderResponse): void {
        this.selectedOrder = order;
        this.showViewModal = true;
    }

    closeViewModal(): void {
        this.showViewModal = false;
        this.selectedOrder = null;
    }

    // Cancel order
    confirmCancel(order: SalesOrderResponse): void {
        if (!this.canCancel(order)) {
            this.toastService.warning('Attention', 'Cette commande ne peut plus être annulée');
            return;
        }
        this.orderToCancel = order;
        this.showCancelConfirm = true;
    }

    closeCancelConfirm(): void {
        this.showCancelConfirm = false;
        this.orderToCancel = null;
    }

    cancelOrder(): void {
        if (!this.orderToCancel?.id) return;

        this.salesOrderService.cancel(this.orderToCancel.id).subscribe({
            next: () => {
                this.toastService.success('Succès', 'Commande annulée avec succès');
                this.loadOrders();
                this.closeCancelConfirm();
            },
            error: (err) => {
                console.error('Error cancelling order', err);
                this.toastService.error('Erreur', 'Impossible d\'annuler la commande');
                this.closeCancelConfirm();
            }
        });
    }

    getStatusBadgeClass(status: string): string {
        switch (status) {
            case 'APPROVED':
            case 'RESERVED':
                return 'badge-success';
            case 'PENDING':
                return 'badge-warning';
            case 'SHIPPED':
            case 'DELIVERED':
                return 'badge-neutral';
            case 'REJECTED':
            case 'CANCELLED':
                return 'badge-danger';
            default:
                return 'badge-neutral';
        }
    }

    getStatusLabel(status: string): string {
        switch (status) {
            case 'APPROVED': return 'Approuvée';
            case 'RESERVED': return 'Réservée';
            case 'PENDING': return 'En attente';
            case 'SHIPPED': return 'Expédiée';
            case 'DELIVERED': return 'Livrée';
            case 'REJECTED': return 'Rejetée';
            case 'CANCELLED': return 'Annulée';
            default: return status;
        }
    }

    getTotalQuantity(order: SalesOrderResponse): number {
        const lines = order.salesOrderLineDtoResponses || order.salesOrderLineDTOS || [];
        return lines.reduce((sum, line) => sum + line.quantity, 0);
    }

    getTotalPrice(order: SalesOrderResponse): number {
        const lines = order.salesOrderLineDtoResponses || order.salesOrderLineDTOS || [];
        return lines.reduce((sum, line) => sum + (line.quantity * line.price), 0);
    }

    canCancel(order: SalesOrderResponse): boolean {
        // Can cancel if pending or approved (confirmed/reserved)
        // Cannot cancel if shipped, delivered, or already cancelled
        const cancellableStatuses = ['PENDING', 'APPROVED', 'RESERVED'];
        return cancellableStatuses.includes(order.status);
    }
}
