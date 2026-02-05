import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SalesOrderService } from '../../../../services/sales-order.service';
import { AuthServiceService } from '../../../../services/auth-service.service';
import { SalesOrder } from '../../../../models/sales-order.model';

interface OrderStats {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
}

@Component({
    selector: 'app-client-dashboard-home',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './client-dashboard-home.component.html',
    styleUrl: './client-dashboard-home.component.css'
})
export class ClientDashboardHomeComponent implements OnInit {
    stats: OrderStats = {
        total: 0,
        pending: 0,
        approved: 0,
        rejected: 0
    };
    recentOrders: SalesOrder[] = [];
    userProfile: any = null;
    loading = true;
    error = '';

    constructor(
        private salesOrderService: SalesOrderService,
        private authService: AuthServiceService
    ) { }

    ngOnInit(): void {
        this.loadDashboardData();
    }

    loadDashboardData(): void {
        const user = this.authService.getCurrentUser();
        this.userProfile = user;
        console.log('=== CLIENT DASHBOARD - Loading Data ===');
        console.log('Current user:', user);

        if (!user || !user.id) {
            console.error('User ID not found. User object:', user);

            // Try to re-decode the token
            const token = localStorage.getItem('auth_token');
            if (token) {
                console.log('Attempting to re-authenticate...');
                // Force re-authentication by calling getCurrentUser again
                setTimeout(() => {
                    const retryUser = this.authService.getCurrentUser();
                    if (retryUser && retryUser.id) {
                        console.log('Successfully retrieved user ID on retry:', retryUser.id);
                        this.loadOrdersForUser(retryUser.id);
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

        this.loadOrdersForUser(user.id);
    }

    private loadOrdersForUser(userId: number): void {
        this.salesOrderService.findByClientId(userId).subscribe({
            next: (orders) => {
                console.log('Orders loaded successfully:', orders.length);
                this.calculateStats(orders);
                this.recentOrders = orders.slice(0, 5);
                this.loading = false;
            },
            error: (err) => {
                this.error = 'Erreur lors du chargement des données';
                this.loading = false;
                console.error('Error loading orders:', err);
            }
        });
    }

    calculateStats(orders: SalesOrder[]): void {
        this.stats.total = orders.length;
        this.stats.pending = orders.filter(o => o.status === 'PENDING').length;
        this.stats.approved = orders.filter(o => o.status === 'APPROVED').length;
        this.stats.rejected = orders.filter(o => o.status === 'REJECTED').length;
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
                return 'badge-primary';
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

    getOrderTotal(order: SalesOrder): number {
        const lines = (order as any).salesOrderLineDtoResponses || (order as any).salesOrderLineDTOS || [];
        return lines.reduce((sum: number, line: any) => sum + (line.quantity * line.price), 0);
    }

    getLineCount(order: SalesOrder): number {
        const lines = (order as any).salesOrderLineDtoResponses || (order as any).salesOrderLineDTOS || [];
        return lines.length;
    }
}
