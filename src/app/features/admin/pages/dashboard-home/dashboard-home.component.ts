import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../../services/product.service';
import { SalesOrderService } from '../../../../services/sales-order.service';
import { PurchaseOrderService } from '../../../../services/purchase-order.service';
import { WarehouseService } from '../../../../services/warehouse.service';
import { SupplierService } from '../../../../services/supplier.service';
import { InventoryService } from '../../../../services/inventory.service';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.css'
})
export class DashboardHomeComponent implements OnInit {
  today = new Date();

  // Statistics
  stats = {
    totalProducts: 0,
    totalSalesOrders: 0,
    totalPurchaseOrders: 0,
    totalWarehouses: 0,
    totalSuppliers: 0,
    pendingSalesOrders: 0,
    pendingPurchaseOrders: 0,
    lowStockItems: 0
  };

  // Recent orders
  recentSalesOrders: any[] = [];
  recentPurchaseOrders: any[] = [];

  loading = true;

  constructor(
    private productService: ProductService,
    private salesOrderService: SalesOrderService,
    private purchaseOrderService: PurchaseOrderService,
    private warehouseService: WarehouseService,
    private supplierService: SupplierService,
    private inventoryService: InventoryService
  ) { }

  ngOnInit(): void {
    this.loadStatistics();
  }

  loadStatistics(): void {
    // Load products count
    this.productService.findAll().subscribe({
      next: (products) => {
        this.stats.totalProducts = products.length;
      },
      error: (err) => console.error('Error loading products', err)
    });

    // Load sales orders
    this.salesOrderService.findAll().subscribe({
      next: (orders) => {
        this.stats.totalSalesOrders = orders.length;
        this.stats.pendingSalesOrders = orders.filter(o => o.status === 'PENDING').length;
        this.recentSalesOrders = orders.slice(0, 5);
      },
      error: (err) => console.error('Error loading sales orders', err)
    });

    // Load purchase orders
    this.purchaseOrderService.findAll().subscribe({
      next: (orders) => {
        this.stats.totalPurchaseOrders = orders.length;
        this.stats.pendingPurchaseOrders = orders.filter((o: any) => o.status === 'PENDING').length;
        this.recentPurchaseOrders = orders.slice(0, 5);
      },
      error: (err) => console.error('Error loading purchase orders', err)
    });

    // Load warehouses count
    this.warehouseService.findAll().subscribe({
      next: (warehouses) => {
        this.stats.totalWarehouses = warehouses.length;
      },
      error: (err) => console.error('Error loading warehouses', err)
    });

    // Load suppliers count
    this.supplierService.findAll().subscribe({
      next: (suppliers) => {
        this.stats.totalSuppliers = suppliers.length;
      },
      error: (err) => console.error('Error loading suppliers', err)
    });

    // Load inventories for low stock
    this.inventoryService.findAll().subscribe({
      next: (inventories) => {
        this.stats.lowStockItems = inventories.filter((inv: any) => inv.quantityOnHand < 10).length;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading inventories', err);
        this.loading = false;
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'APPROVED': return 'status-approved';
      case 'PENDING': return 'status-pending';
      case 'CANCELLED': return 'status-cancelled';
      case 'SHIPPED': return 'status-shipped';
      default: return 'status-default';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'APPROVED': return 'Approuvée';
      case 'PENDING': return 'En attente';
      case 'CANCELLED': return 'Annulée';
      case 'SHIPPED': return 'Expédiée';
      default: return status;
    }
  }
}
