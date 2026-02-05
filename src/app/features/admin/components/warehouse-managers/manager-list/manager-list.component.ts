import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ManagerService } from '../../../../../services/manager.service';

@Component({
  selector: 'app-manager-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './manager-list.component.html',
  styles: []
})
export class ManagerListComponent implements OnInit {
  managers: any[] = [];
  loading = false;

  constructor(private managerService: ManagerService) { }

  ngOnInit(): void {
    this.loadManagers();
  }

  loadManagers(): void {
    this.loading = true;
    this.managerService.findAll().subscribe({
      next: (data) => {
        this.managers = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading managers', err);
        this.loading = false;
      }
    });
  }
}
