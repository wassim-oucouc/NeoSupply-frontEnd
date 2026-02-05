import { Routes } from '@angular/router';
import { ManagerLayoutComponent } from './manager-layout/manager-layout.component';
import { ManagerHomeComponent } from './pages/manager-home/manager-home.component';
import { ManagerCarriersComponent } from './pages/manager-carriers/manager-carriers.component';
import { ManagerSalesOrdersComponent } from './pages/manager-sales-orders/manager-sales-orders.component';
import { ManagerShipmentsComponent } from './pages/manager-shipments/manager-shipments.component';
import { ManagerSuppliersComponent } from './pages/manager-suppliers/manager-suppliers.component';
import { ManagerPurchaseOrdersComponent } from './pages/manager-purchase-orders/manager-purchase-orders.component';
import { SupplierFormComponent } from '../admin/components/suppliers/supplier-form/supplier-form.component';
import { authGuard } from '../../guards/auth.guard';

export const managerRoutes: Routes = [
    {
        path: '',
        component: ManagerLayoutComponent,
        canActivate: [authGuard],
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: ManagerHomeComponent },
            { path: 'carriers', component: ManagerCarriersComponent },
            { path: 'sales-orders', component: ManagerSalesOrdersComponent },
            { path: 'shipments', component: ManagerShipmentsComponent },
            { path: 'suppliers', component: ManagerSuppliersComponent },
            { path: 'suppliers/add', component: SupplierFormComponent },
            { path: 'suppliers/edit/:id', component: SupplierFormComponent },
            { path: 'purchase-orders', component: ManagerPurchaseOrdersComponent },
        ]
    }
];
