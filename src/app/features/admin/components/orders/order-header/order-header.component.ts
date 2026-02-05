import {Component, Input} from '@angular/core';
import {OrderFilterComponent} from '../order-filter/order-filter.component';
import {OrderListComponent} from '../order-list/order-list.component';
import {OrderNavigationComponent} from '../order-navigation/order-navigation.component';

@Component({
  selector: 'app-order-header',
  imports: [
    OrderFilterComponent,
    OrderListComponent,
    OrderNavigationComponent
  ],
  standalone: true,
  templateUrl: './order-header.component.html',
  styleUrl: './order-header.component.css'
})
export class OrderHeaderComponent {
  @Input() pageTitle!: string;
  @Input() subtitle!: string;

}
