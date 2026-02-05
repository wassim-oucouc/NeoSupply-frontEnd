import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PurchaseOrderListComponent } from '../../../admin/components/orders/purchase-order-list/purchase-order-list.component';

@Component({
    selector: 'app-manager-purchase-orders',
    standalone: true,
    imports: [CommonModule, PurchaseOrderListComponent],
    template: `
    <div class="space-y-8 fade-in">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Commandes <span
                        class="text-primary-600">d'Achat</span></h1>
                <p class="text-slate-500 font-medium">Gérez vos approvisionnements et commandes fournisseurs.
                </p>
            </div>
        </div>

        <div class="slide-up">
            <app-purchase-order-list></app-purchase-order-list>
        </div>
    </div>
  `,
    styles: []
})
export class ManagerPurchaseOrdersComponent { }
