import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SalesOrderService } from '../../../../../services/sales-order.service';
import { SalesOrder, SalesOrderResponse } from '../../../../../models/sales-order.model';
import { SalesOrderLine } from '../../../../../models/sales-order-line.model';

import { ToastService } from '../../../../../shared/components/toast/toast.service';
import { ConfirmDialogComponent } from '../../../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
    selector: 'app-order-details',
    standalone: true,
    imports: [CommonModule, RouterLink, ConfirmDialogComponent],
    templateUrl: './order-details.component.html',
    styleUrl: './order-details.component.css'
})
export class OrderDetailsComponent implements OnInit {
    order: SalesOrderResponse | null = null;
    loading = true;
    error = '';

    showCancelConfirm = false;

    constructor(
        private route: ActivatedRoute,
        private salesOrderService: SalesOrderService,
        private toastService: ToastService
    ) { }

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadOrderDetails(+id);
        }
    }

    loadOrderDetails(id: number): void {
        console.log(`Loading order details for ID: ${id}`);
        this.salesOrderService.findById(id).subscribe({
            next: (order: SalesOrderResponse) => {
                console.log('Order details fetched successfully:', order);
                this.order = order;
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading order details:', err);
                if (err.status === 403) {
                    this.error = 'Accès refusé. Vous n\'avez pas la permission de voir cette commande.';
                } else if (err.status === 404) {
                    this.error = 'Commande non trouvée.';
                } else {
                    this.error = 'Erreur lors du chargement des détails de la commande.';
                }
                this.loading = false;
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
            default: return 'badge-neutral';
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

    getLineTotal(line: SalesOrderLine): number {
        return line.quantity * line.price;
    }

    getOrderTotal(): number {
        const lines = this.order?.salesOrderLineDtoResponses || this.order?.salesOrderLineDTOS || [];
        return lines.reduce((sum, line) => sum + this.getLineTotal(line), 0);
    }

    canCancel(): boolean {
        if (!this.order) return false;
        const cancellableStatuses = ['PENDING', 'APPROVED', 'RESERVED'];
        return cancellableStatuses.includes(this.order.status);
    }

    confirmCancel(): void {
        this.showCancelConfirm = true;
    }

    closeCancelConfirm(): void {
        this.showCancelConfirm = false;
    }

    cancelOrder(): void {
        if (!this.order?.id) return;

        this.salesOrderService.cancel(this.order.id).subscribe({
            next: () => {
                this.toastService.success('Succès', 'Commande annulée avec succès');
                this.loadOrderDetails(this.order!.id!);
                this.closeCancelConfirm();
            },
            error: (err) => {
                console.error('Error cancelling order', err);
                this.toastService.error('Erreur', 'Impossible d\'annuler la commande');
                this.closeCancelConfirm();
            }
        });
    }
}
