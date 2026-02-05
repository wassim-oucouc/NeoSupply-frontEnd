import { Component } from '@angular/core';
import { ManagerListComponent } from '../../components/warehouse-managers/manager-list/manager-list.component';

@Component({
  selector: 'app-dashboard-warehouse-managers',
  standalone: true,
  imports: [ManagerListComponent],
  templateUrl: './dahsboard-warehouse-managers.component.html',
  styleUrl: './dahsboard-warehouse-managers.component.css'
})
export class DahsboardWarehouseManagersComponent {

}
