import { Component } from '@angular/core';
import { ProductListComponent } from '../../components/products/product-list/product-list.component';

@Component({
  selector: 'app-dashboard-products',
  standalone: true,
  imports: [ProductListComponent],
  templateUrl: './dashboard-products.component.html',
  styleUrl: './dashboard-products.component.css'
})
export class DashboardProductsComponent {

}
