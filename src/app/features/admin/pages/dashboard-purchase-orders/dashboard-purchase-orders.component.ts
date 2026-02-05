import { Component } from '@angular/core';
import { PurchaseOrderListComponent } from '../../components/orders/purchase-order-list/purchase-order-list.component';

@Component({
    selector: 'app-dashboard-purchase-orders',
    standalone: true,
    imports: [PurchaseOrderListComponent],
    template: `<app-purchase-order-list></app-purchase-order-list>`,
    styles: []
})
export class DashboardPurchaseOrdersComponent {
}
