import { RouterModule, Routes } from '@angular/router';
import { RegisterPageComponent } from './features/auth/pages/register-page/register-page.component';
import { LoginPageComponent } from './features/auth/pages/login-page/login-page.component';
import { DahsboardOrdersComponent } from './features/admin/pages/dahsboard-sales-order/dahsboard-orders.component';
import { AdminLayoutComponent } from './features/admin/components/layout/admin-layout/admin-layout.component';
import { authGuard } from './guards/auth.guard';
import { DashboardHomeComponent } from './features/admin/pages/dashboard-home/dashboard-home.component';
import { DashboardProductsComponent } from './features/admin/pages/dashboard-products/dashboard-products.component';
import {
  ProductFormAddComponent
} from './features/admin/components/products/product-form-add/product-form-add.component';
import {
  DashboardPurchaseOrdersComponent
} from './features/admin/pages/dashboard-purchase-orders/dashboard-purchase-orders.component';
import {
  PurchaseOrderFormComponent
} from './features/admin/components/orders/purchase-order-form/purchase-order-form.component';
import { SalesOrderFormComponent } from './features/admin/components/orders/sales-order-form/sales-order-form.component';
import { DashboardSuppliersComponent } from './features/admin/pages/dashboard-suppliers/dashboard-suppliers.component';
import { SupplierFormComponent } from './features/admin/components/suppliers/supplier-form/supplier-form.component';
import {
  DahsboardWarehouseManagersComponent
} from './features/admin/pages/dahsboard-warehouse-managers/dahsboard-warehouse-managers.component';
import { ManagerFormComponent } from './features/admin/components/warehouse-managers/manager-form/manager-form.component';
import { WarehouseListComponent } from './features/admin/components/warehouses/warehouse-list/warehouse-list.component';
import { WarehouseFormComponent } from './features/admin/components/warehouses/warehouse-form/warehouse-form.component';
import { DashboardInventoryComponent } from './features/admin/pages/dashboard-inventory/dashboard-inventory.component';
import { InventoryFormComponent } from './features/admin/components/inventories/inventory-form/inventory-form.component';

// Client imports
import { ClientLayoutComponent } from './features/client/components/layout/client-layout/client-layout.component';
import { ClientDashboardHomeComponent } from './features/client/pages/dashboard-home/client-dashboard-home.component';
import { MyOrdersComponent } from './features/client/pages/my-orders/my-orders.component';
import { OrderDetailsComponent } from './features/client/components/orders/order-details/order-details.component';
import { OrderCreateComponent } from './features/client/components/orders/order-create/order-create.component';

export const routes: Routes = [
  {
    path: 'app/register',
    component: RegisterPageComponent
  },
  {
    path: 'app/login',
    component: LoginPageComponent
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardHomeComponent },

      { path: 'products', component: DashboardProductsComponent },
      { path: 'products/add', component: ProductFormAddComponent },
      { path: 'products/edit/:id', component: ProductFormAddComponent },

      { path: 'inventories', component: DashboardInventoryComponent },
      { path: 'inventories/add', component: InventoryFormComponent },
      { path: 'inventories/edit/:id', component: InventoryFormComponent },

      { path: 'purchase-orders', component: DashboardPurchaseOrdersComponent },
      { path: 'purchase-orders/add', component: PurchaseOrderFormComponent },

      { path: 'sales-orders', component: DahsboardOrdersComponent },
      { path: 'sales-orders/add', component: SalesOrderFormComponent },

      { path: 'suppliers', component: DashboardSuppliersComponent },
      { path: 'suppliers/add', component: SupplierFormComponent },
      { path: 'suppliers/edit/:id', component: SupplierFormComponent },

      { path: 'managers', component: DahsboardWarehouseManagersComponent },
      { path: 'managers/add', component: ManagerFormComponent },

      { path: 'warehouses', component: WarehouseListComponent },
      { path: 'warehouses/add', component: WarehouseFormComponent },
      { path: 'warehouses/edit/:id', component: WarehouseFormComponent },

      { path: 'carriers', loadComponent: () => import('./features/admin/pages/dashboard-carriers/dashboard-carriers.component').then(m => m.DashboardCarriersComponent) },
    ]
  },
  {
    path: 'client',
    component: ClientLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: ClientDashboardHomeComponent },
      { path: 'orders', component: MyOrdersComponent },
      { path: 'orders/new', component: OrderCreateComponent },
      { path: 'orders/:id', component: OrderDetailsComponent },
    ]
  },
  {
    path: 'manager',
    loadChildren: () => import('./features/manager/manager.routes').then(m => m.managerRoutes)
  },
  { path: '', redirectTo: 'app/login', pathMatch: 'full' }
];
