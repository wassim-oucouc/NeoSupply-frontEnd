import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SalesOrderService } from '../../../../services/sales-order.service';
import { CarrierService } from '../../../../services/carrier.service';
import { SalesOrderResponse } from '../../../../models/sales-order.model';
import { Carrier } from '../../../../models/carrier.model';

@Component({
    selector: 'app-manager-shipments',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './manager-shipments.component.html',
    styleUrl: './manager-shipments.component.css'
})
export class ManagerShipmentsComponent implements OnInit {
    orders: SalesOrderResponse[] = [];
    carriers: Carrier[] = [];
    loading = false;

    // Pagination state
    currentPage = 0;
    pageSize = 10;
    totalElements = 0;
    totalPages = 0;

    showShipModal = false;
    showDetailsModal = false;
    selectedOrder: SalesOrderResponse | null = null;
    selectedCarrierId: number | null = null;

    constructor(
        private salesOrderService: SalesOrderService,
        private carrierService: CarrierService
    ) { }

    ngOnInit(): void {
        this.loadData();
        this.loadCarriers();
    }

    loadData(): void {
        this.loading = true;
        this.salesOrderService.findAllPaginated(this.currentPage, this.pageSize).subscribe({
            next: (page) => {
                // Only show orders that are ready for shipment (PLANNED, RESERVED)
                // For this demo context, we'll show RESERVED orders as "ready to ship"
                this.orders = this.mapOrders(page.content).filter(o =>
                    o.status === 'RESERVED' || o.status === 'PLANNED' || o.status === 'APPROVED'
                );
                this.totalElements = this.orders.length; // Simplified for filtered list
                this.totalPages = Math.ceil(this.orders.length / this.pageSize);
                this.loading = false;
            },
            error: (err) => {
                console.error('Failed to load shipment candidates:', err);
                this.loading = false;
            }
        });
    }

    private mapOrders(orders: SalesOrderResponse[]): SalesOrderResponse[] {
        return orders.map(order => ({
            ...order,
            clientName: order.clientDtoResponse ? `${order.clientDtoResponse.prenom} ${order.clientDtoResponse.nom}` : order.clientName,
            clientEmail: order.clientDtoResponse?.email || order.clientEmail,
            warehouseName: order.warehouseDtoResponse?.name || order.warehouseName,
            warehouseCode: order.warehouseDtoResponse?.code || order.warehouseCode,
            createdAt: typeof order.createdAt === 'number' && order.createdAt > 10000000000 ? order.createdAt : (typeof order.createdAt === 'number' ? order.createdAt * 1000 : order.createdAt)
        }));
    }

    loadCarriers(): void {
        this.carrierService.findAll().subscribe(carriers => {
            this.carriers = carriers.filter(c => c.active);
        });
    }

    openShipModal(order: SalesOrderResponse): void {
        this.selectedOrder = order;
        this.selectedCarrierId = null;
        this.showShipModal = true;
    }

    openDetailsModal(order: SalesOrderResponse): void {
        this.selectedOrder = order;
        this.showDetailsModal = true;
    }

    confirmShipment(): void {
        if (this.selectedOrder?.id && this.selectedCarrierId) {
            this.salesOrderService.approve(this.selectedOrder.id, this.selectedCarrierId).subscribe(() => {
                this.showShipModal = false;
                this.loadData();
            });
        }
    }

    getTotalAmount(order: SalesOrderResponse): number {
        const lines = order.salesOrderLineDtoResponses || order.salesOrderLineDTOS || [];
        return lines.reduce((total, line) => total + (line.price * line.quantity), 0);
    }

    get pagesArray(): number[] {
        return Array.from({ length: this.totalPages }, (_, i) => i);
    }

    onPageChange(page: number): void {
        this.currentPage = page;
        this.loadData();
    }
}
