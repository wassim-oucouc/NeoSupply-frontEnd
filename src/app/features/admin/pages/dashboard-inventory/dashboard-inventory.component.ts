import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventoryListComponent } from '../../components/inventories/inventory-list/inventory-list.component';

@Component({
    selector: 'app-dashboard-inventory',
    standalone: true,
    imports: [CommonModule, InventoryListComponent],
    template: `<app-inventory-list></app-inventory-list>`,
    styles: []
})
export class DashboardInventoryComponent { }
