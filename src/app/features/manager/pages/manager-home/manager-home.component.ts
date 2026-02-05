import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-manager-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './manager-home.component.html',
  styleUrl: './manager-home.component.css'
})
export class ManagerHomeComponent implements OnInit {
  stats = {
    pendingOrders: 12,
    activeCarriers: 5,
    lowStockItems: 3,
    totalSuppliers: 8
  };

  recentActivities = [
    { type: 'order', message: 'Nouvelle commande cliente #4529 à valider', time: 'Il y a 10 min' },
    { type: 'carrier', message: 'Transporteur "DHL Express" activé', time: 'Il y a 45 min' },
    { type: 'stock', message: 'Alerte stock bas: iPhone 15 Pro', time: 'Il y a 2h' }
  ];

  constructor() { }

  ngOnInit(): void {
    // Logic will be wired to real APIs in next steps
  }
}
