import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SalesOrderService } from '../../../../services/sales-order.service';
import { CarrierService } from '../../../../services/carrier.service';
import { SalesOrderResponse } from '../../../../models/sales-order.model';
import { Carrier } from '../../../../models/carrier.model';

@Component({
  selector: 'app-manager-sales-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manager-sales-orders.component.html',
  styleUrl: './manager-sales-orders.component.css'
})
export class ManagerSalesOrdersComponent implements OnInit {
  orders: SalesOrderResponse[] = [];
  carriers: Carrier[] = [];
  loading = false;

  // Pagination state
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;

  showApproveModal = false;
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
        this.orders = this.mapOrders(page.content);
        this.totalElements = page.totalElements;
        this.totalPages = page.totalPages;
        this.loading = false;
      },
      error: (err) => {
        console.error('Paginated loading failed, attempting fallback to findAll():', err);
        this.salesOrderService.findAll().subscribe({
          next: (data) => {
            this.orders = this.mapOrders(data);
            this.totalElements = data.length;
            this.totalPages = Math.ceil(data.length / this.pageSize);
            this.loading = false;
          },
          error: (fallbackErr) => {
            console.error('Fallback also failed:', fallbackErr);
            this.loading = false;
          }
        });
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
      // Convert timestamp in seconds to milliseconds if it's a number and looks like seconds
      createdAt: typeof order.createdAt === 'number' && order.createdAt > 10000000000 ? order.createdAt : (typeof order.createdAt === 'number' ? order.createdAt * 1000 : order.createdAt)
    }));
  }

  loadCarriers(): void {
    this.carrierService.findAll().subscribe(carriers => {
      this.carriers = carriers.filter(c => c.active);
    });
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadData();
  }

  openApproveModal(order: SalesOrderResponse): void {
    this.selectedOrder = order;
    this.selectedCarrierId = null;
    this.showApproveModal = true;
  }

  openDetailsModal(order: SalesOrderResponse): void {
    this.selectedOrder = order;
    this.showDetailsModal = true;
  }

  confirmApproval(): void {
    if (this.selectedOrder?.id && this.selectedCarrierId) {
      this.salesOrderService.approve(this.selectedOrder.id, this.selectedCarrierId).subscribe(() => {
        this.showApproveModal = false;
        this.loadData();
      });
    }
  }

  cancelOrder(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir annuler cette commande ?')) {
      this.salesOrderService.cancel(id).subscribe(() => {
        this.loadData();
      });
    }
  }

  getStatusBadgeClass(status: string): string {
    if (!status) return 'bg-slate-50 text-slate-600 ring-1 ring-slate-100';
    switch (status.toUpperCase()) {
      case 'CREATED': return 'bg-blue-50 text-blue-600 ring-1 ring-blue-100';
      case 'RESERVED': return 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100';
      case 'SHIPPED': return 'bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100';
      case 'CANCELED':
      case 'CANCELLED': return 'bg-rose-50 text-rose-600 ring-1 ring-rose-100';
      default: return 'bg-slate-50 text-slate-600 ring-1 ring-slate-100';
    }
  }

  get pagesArray(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }

  getTotalAmount(order: SalesOrderResponse): number {
    const lines = order.salesOrderLineDtoResponses || order.salesOrderLineDTOS || [];
    return lines.reduce((total, line) => total + (line.price * line.quantity), 0);
  }
}
