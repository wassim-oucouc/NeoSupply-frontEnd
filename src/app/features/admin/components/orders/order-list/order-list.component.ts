import {Component, Input} from '@angular/core';
import {OrderHeaderComponent} from '../order-header/order-header.component';
import {OrderCardComponent} from '../sales-order-card/order-card.component';

@Component({
  selector: 'app-order-list',
  imports: [OrderCardComponent],
  standalone: true,
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.css'
})
export class OrderListComponent {
  @Input() totalItems : number = 0;
  protected pendingOrders: string = "";
  protected processingOrders: string =" ";
  protected completedOrders: string = "";
  protected totalOrders: string = "";

}
