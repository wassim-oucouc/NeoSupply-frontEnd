import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthServiceService } from '../../../../../services/auth-service.service';
import { SupplierService } from '../../../../../services/supplier.service';
import { Supplier } from '../../../../../models/supplier.model';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { ConfirmDialogComponent } from '../../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ToastService } from '../../../../../shared/components/toast/toast.service';

@Component({
  selector: 'app-supplier-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ModalComponent, ConfirmDialogComponent],
  templateUrl: './supplier-list.component.html',
  styleUrl: './supplier-list.component.css'
})
export class SupplierListComponent implements OnInit {
  suppliers: Supplier[] = [];
  filteredSuppliers: Supplier[] = [];
  loading = false;
  searchTerm = '';

  // Modal state
  showViewModal = false;
  selectedSupplier: Supplier | null = null;

  // Confirm dialog state
  showDeleteConfirm = false;
  supplierToDelete: Supplier | null = null;

  constructor(
    private supplierService: SupplierService,
    private authService: AuthServiceService,
    private toastService: ToastService
  ) { }

  get basePath(): string {
    return this.authService.isManager() ? '/manager/suppliers' : '/admin/suppliers';
  }

  ngOnInit(): void {
    this.loadSuppliers();
  }

  loadSuppliers(): void {
    this.loading = true;
    this.supplierService.findAll().subscribe({
      next: (data) => {
        this.suppliers = data;
        this.filteredSuppliers = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading suppliers', err);
        this.toastService.error('Erreur', 'Impossible de charger les fournisseurs');
        this.loading = false;
      }
    });
  }

  filterSuppliers(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredSuppliers = this.suppliers.filter(supplier =>
      supplier.name.toLowerCase().includes(term) ||
      supplier.email.toLowerCase().includes(term) ||
      (supplier.contact && supplier.contact.toLowerCase().includes(term))
    );
  }

  viewSupplier(supplier: Supplier): void {
    this.selectedSupplier = supplier;
    this.showViewModal = true;
  }

  closeViewModal(): void {
    this.showViewModal = false;
    this.selectedSupplier = null;
  }

  confirmDelete(supplier: Supplier): void {
    this.supplierToDelete = supplier;
    this.showDeleteConfirm = true;
  }

  cancelDelete(): void {
    this.showDeleteConfirm = false;
    this.supplierToDelete = null;
  }

  deleteSupplier(): void {
    if (!this.supplierToDelete?.id) return;

    this.supplierService.delete(this.supplierToDelete.id).subscribe({
      next: () => {
        this.toastService.success('Succès', 'Fournisseur supprimé avec succès');
        this.loadSuppliers();
        this.cancelDelete();
      },
      error: (err) => {
        console.error('Error deleting supplier', err);
        this.toastService.error('Erreur', 'Impossible de supprimer le fournisseur');
        this.cancelDelete();
      }
    });
  }
}
