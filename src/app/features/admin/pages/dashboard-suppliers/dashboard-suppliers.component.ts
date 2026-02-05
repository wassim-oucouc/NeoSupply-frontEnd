import { Component } from '@angular/core';
import { SupplierListComponent } from '../../components/suppliers/supplier-list/supplier-list.component';

@Component({
  selector: 'app-dashboard-suppliers',
  standalone: true,
  imports: [SupplierListComponent],
  templateUrl: './dashboard-suppliers.component.html',
  styleUrl: './dashboard-suppliers.component.css'
})
export class DashboardSuppliersComponent {

}
