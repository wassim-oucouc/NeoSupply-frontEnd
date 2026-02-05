import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SupplierListComponent } from '../../../../features/admin/components/suppliers/supplier-list/supplier-list.component';

@Component({
  selector: 'app-manager-suppliers',
  standalone: true,
  imports: [CommonModule, SupplierListComponent],
  templateUrl: './manager-suppliers.component.html',
  styleUrl: './manager-suppliers.component.css'
})
export class ManagerSuppliersComponent { }
