import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ManagerSidebarComponent } from '../components/manager-sidebar/manager-sidebar.component';
import { ManagerHeaderComponent } from '../components/manager-header/manager-header.component';

@Component({
  selector: 'app-manager-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ManagerSidebarComponent, ManagerHeaderComponent],
  templateUrl: './manager-layout.component.html',
  styleUrl: './manager-layout.component.css'
})
export class ManagerLayoutComponent {

}
