import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SupplierService } from '../../../../services/supplier.service';
import { PurchaseOrderService } from '../../../../services/purchase-order.service';
import { CarrierService } from '../../../../services/carrier.service';

@Component({
    selector: 'app-manager-dashboard-home',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './manager-dashboard-home.component.html',
    styleUrl: './manager-dashboard-home.component.css'
})
export class ManagerDashboardHomeComponent implements OnInit {
    stats = {
        suppliers: 0,
        purchaseOrders: 0,
        pendingOrders: 0,
        carriers: 0
    };
    loading = true;

    constructor(
        private supplierService: SupplierService,
        private purchaseOrderService: PurchaseOrderService,
        private carrierService: CarrierService
    ) { }

    ngOnInit(): void {
        this.loadStats();
    }

    loadStats(): void {
        // Load suppliers count
        this.supplierService.findAll().subscribe({
            next: (suppliers) => this.stats.suppliers = suppliers.length,
            error: (err) => console.error('Error loading suppliers', err)
        });

        // Load purchase orders count
        this.purchaseOrderService.findAll().subscribe({
            next: (orders) => {
                this.stats.purchaseOrders = orders.length;
                this.stats.pendingOrders = orders.filter(o => o.status === 'PENDING').length;
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading purchase orders', err);
                this.loading = false;
            }
        });

        // Load carriers count
        this.carrierService.findAll().subscribe({
            next: (carriers) => this.stats.carriers = carriers.length,
            error: (err) => console.error('Error loading carriers', err)
        });
    }
}
