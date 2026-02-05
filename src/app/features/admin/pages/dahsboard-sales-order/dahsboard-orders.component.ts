import { Component, Input } from '@angular/core';
import { SalesOrderListComponent } from '../../components/orders/sales-order-list/sales-order-list.component';

@Component({
  selector: 'app-dashboard-sales-order',
  imports: [SalesOrderListComponent],
  templateUrl: './dahsboard-orders.component.html',
  standalone: true,
  styleUrl: './dahsboard-orders.component.css'
})
export class DahsboardOrdersComponent {
  @Input() purchaseOrders: any;
  protected totalOrders: any;
  protected salesOrders: any;

}
