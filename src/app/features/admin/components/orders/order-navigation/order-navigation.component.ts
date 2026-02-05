import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-order-navigation',
  imports: [],
  standalone: true,
  templateUrl: './order-navigation.component.html',
  styleUrl: './order-navigation.component.css'
})
export class OrderNavigationComponent {
  @Input() purchaseOrders!: any;
  @Input() salesOrders!: any;
  @Input() totalOrders!: any;

 }
