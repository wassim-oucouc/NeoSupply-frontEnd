import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarrierService } from '../../../../services/carrier.service';
import { Carrier, CarrierDTO } from '../../../../models/carrier.model';

@Component({
  selector: 'app-manager-carriers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manager-carriers.component.html',
  styleUrl: './manager-carriers.component.css'
})
export class ManagerCarriersComponent implements OnInit {
  carriers: Carrier[] = [];
  loading = false;
  error = '';

  showModal = false;
  editingCarrier: Carrier | null = null;
  carrierForm: CarrierDTO = { name: '', active: true };

  constructor(private carrierService: CarrierService) { }

  ngOnInit(): void {
    this.loadCarriers();
  }

  loadCarriers(): void {
    this.loading = true;
    this.carrierService.findAll().subscribe({
      next: (data) => {
        this.carriers = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des transporteurs';
        this.loading = false;
      }
    });
  }

  openAddModal(): void {
    this.editingCarrier = null;
    this.carrierForm = { name: '', active: true };
    this.showModal = true;
  }

  openEditModal(carrier: Carrier): void {
    this.editingCarrier = carrier;
    this.carrierForm = { id: carrier.id, name: carrier.name, active: carrier.active };
    this.showModal = true;
  }

  saveCarrier(): void {
    const dto: CarrierDTO = {
      name: this.carrierForm.name,
      active: this.editingCarrier ? this.editingCarrier.active : true
    };

    if (this.editingCarrier?.id) {
      dto.id = this.editingCarrier.id;
      this.carrierService.update(this.editingCarrier.id, dto).subscribe(() => {
        this.loadCarriers();
        this.showModal = false;
      });
    } else {
      this.carrierService.create(dto).subscribe(() => {
        this.loadCarriers();
        this.showModal = false;
      });
    }
  }

  toggleCarrierStatus(carrier: Carrier): void {
    const action = carrier.active ? this.carrierService.deactivateCarrier(carrier.id!) : this.carrierService.activateCarrier(carrier.id!);
    action.subscribe(() => this.loadCarriers());
  }

  deleteCarrier(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce transporteur ?')) {
      this.carrierService.delete(id).subscribe(() => this.loadCarriers());
    }
  }
}
