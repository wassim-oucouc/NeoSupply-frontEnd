import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManagerCarriersComponent } from '../../../../features/manager/pages/manager-carriers/manager-carriers.component';

@Component({
  selector: 'app-dashboard-carriers',
  standalone: true,
  imports: [CommonModule, ManagerCarriersComponent],
  template: `
    <div class="space-y-6">
        <app-manager-carriers></app-manager-carriers>
    </div>
  `
})
export class DashboardCarriersComponent { }
