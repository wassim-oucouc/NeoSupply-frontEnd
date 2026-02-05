import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CarrierService } from '../../../../../services/carrier.service';
import { Carrier } from '../../../../../models/carrier.model';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { ConfirmDialogComponent } from '../../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ToastService } from '../../../../../shared/components/toast/toast.service';

@Component({
    selector: 'app-carrier-list',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule, ModalComponent, ConfirmDialogComponent],
    templateUrl: './carrier-list.component.html',
    styleUrl: './carrier-list.component.css'
})
export class CarrierListComponent implements OnInit {
    carriers: Carrier[] = [];
    filteredCarriers: Carrier[] = [];
    loading = false;
    searchTerm = '';

    // Create/Edit modal
    showFormModal = false;
    editingCarrier: Carrier | null = null;
    carrierForm: Carrier = {
        name: '',
        active: true,
        shipmentDTOList: []
    };

    // Delete confirmation
    showDeleteConfirm = false;
    carrierToDelete: Carrier | null = null;

    constructor(
        private carrierService: CarrierService,
        private toastService: ToastService
    ) { }

    ngOnInit(): void {
        this.loadCarriers();
    }

    loadCarriers(): void {
        this.loading = true;
        this.carrierService.findAll().subscribe({
            next: (data) => {
                this.carriers = data;
                this.applyFilters();
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading carriers', err);
                this.toastService.error('Erreur', 'Impossible de charger les transporteurs');
                this.loading = false;
            }
        });
    }

    applyFilters(): void {
        let filtered = [...this.carriers];
        if (this.searchTerm) {
            const term = this.searchTerm.toLowerCase();
            filtered = filtered.filter(c =>
                c.name?.toLowerCase().includes(term)
            );
        }
        this.filteredCarriers = filtered;
    }

    onSearchChange(): void {
        this.applyFilters();
    }

    // Create/Edit
    openCreateModal(): void {
        this.editingCarrier = null;
        this.carrierForm = {
            name: '',
            active: true,
            shipmentDTOList: []
        };
        this.showFormModal = true;
    }

    openEditModal(carrier: Carrier): void {
        this.editingCarrier = carrier;
        this.carrierForm = { ...carrier };
        this.showFormModal = true;
    }

    closeFormModal(): void {
        this.showFormModal = false;
        this.editingCarrier = null;
    }

    saveCarrier(): void {
        if (!this.carrierForm.name?.trim()) {
            this.toastService.warning('Attention', 'Le nom est requis');
            return;
        }

        if (this.editingCarrier?.id) {
            // Update
            this.carrierService.update(this.editingCarrier.id, this.carrierForm).subscribe({
                next: () => {
                    this.toastService.success('Succès', 'Transporteur modifié avec succès');
                    this.loadCarriers();
                    this.closeFormModal();
                },
                error: (err) => {
                    console.error('Error updating carrier', err);
                    this.toastService.error('Erreur', 'Impossible de modifier le transporteur');
                }
            });
        } else {
            // Create
            this.carrierService.create(this.carrierForm).subscribe({
                next: () => {
                    this.toastService.success('Succès', 'Transporteur créé avec succès');
                    this.loadCarriers();
                    this.closeFormModal();
                },
                error: (err) => {
                    console.error('Error creating carrier', err);
                    this.toastService.error('Erreur', 'Impossible de créer le transporteur');
                }
            });
        }
    }

    // Delete
    confirmDelete(carrier: Carrier): void {
        this.carrierToDelete = carrier;
        this.showDeleteConfirm = true;
    }

    cancelDelete(): void {
        this.showDeleteConfirm = false;
        this.carrierToDelete = null;
    }

    deleteCarrier(): void {
        if (!this.carrierToDelete?.id) return;

        this.carrierService.delete(this.carrierToDelete.id).subscribe({
            next: () => {
                this.toastService.success('Succès', 'Transporteur supprimé avec succès');
                this.loadCarriers();
                this.cancelDelete();
            },
            error: (err) => {
                console.error('Error deleting carrier', err);
                this.toastService.error('Erreur', 'Impossible de supprimer le transporteur');
                this.cancelDelete();
            }
        });
    }

    // Toggle active status
    toggleActive(carrier: Carrier): void {
        if (!carrier.id) return;

        const newStatus = !carrier.active;
        const updatedCarrier = { ...carrier, active: newStatus };

        this.carrierService.update(carrier.id, updatedCarrier).subscribe({
            next: () => {
                this.toastService.success('Succès', `Transporteur ${newStatus ? 'activé' : 'désactivé'} avec succès`);
                this.loadCarriers();
            },
            error: (err) => {
                console.error('Error toggling carrier status', err);
                this.toastService.error('Erreur', 'Impossible de modifier le statut');
            }
        });
    }
}
