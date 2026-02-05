import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, finalize } from 'rxjs';
import { Product } from '../models/product.model';
import { ProductService } from './product.service';
import { ToastService } from '../shared/components/toast/toast.service';

export interface ProductState {
    products: Product[];
    filteredProducts: Product[];
    loading: boolean;
    error: string | null;
    searchTerm: string;
}

const initialState: ProductState = {
    products: [],
    filteredProducts: [],
    loading: false,
    error: null,
    searchTerm: ''
};

@Injectable({
    providedIn: 'root'
})
export class ProductStoreService {
    private state = new BehaviorSubject<ProductState>(initialState);

    // Observables for the UI to consume
    products$ = this.state.asObservable().pipe(map(s => s.products));
    filteredProducts$ = this.state.asObservable().pipe(map(s => s.filteredProducts));
    loading$ = this.state.asObservable().pipe(map(s => s.loading));
    error$ = this.state.asObservable().pipe(map(s => s.error));
    searchTerm$ = this.state.asObservable().pipe(map(s => s.searchTerm));

    constructor(
        private productService: ProductService,
        private toastService: ToastService
    ) { }

    // Get current state snapshot
    private get currentState(): ProductState {
        return this.state.getValue();
    }

    // Reload all products from API
    loadProducts(): void {
        this.updateState({ loading: true, error: null });

        this.productService.findAll().subscribe({
            next: (products: Product[]) => {
                this.updateState({
                    products,
                    loading: false
                });
                this.applyFilter();
            },
            error: (err) => {
                const errorMsg = 'Impossible de charger les produits';
                this.updateState({ error: errorMsg, loading: false });
                this.toastService.error('Erreur', errorMsg);
            }
        });
    }

    // Create product and update state
    createProduct(product: Product): Observable<Product> {
        this.updateState({ loading: true });
        return this.productService.create(product).pipe(
            map(newProduct => {
                const updatedProducts = [...this.currentState.products, newProduct];
                this.updateState({ products: updatedProducts, loading: false });
                this.applyFilter();
                this.toastService.success('Succès', 'Produit créé avec succès');
                return newProduct;
            }),
            finalize(() => this.updateState({ loading: false }))
        );
    }

    // Update product and update state
    updateProduct(id: number, product: Product): Observable<Product> {
        this.updateState({ loading: true });
        return this.productService.update(id, product).pipe(
            map(updatedProduct => {
                const updatedProducts = this.currentState.products.map(p =>
                    p.id === id ? updatedProduct : p
                );
                this.updateState({ products: updatedProducts, loading: false });
                this.applyFilter();
                this.toastService.success('Succès', 'Produit mis à jour');
                return updatedProduct;
            }),
            finalize(() => this.updateState({ loading: false }))
        );
    }

    // Update search term and re-filter
    setSearchTerm(term: string): void {
        this.updateState({ searchTerm: term });
        this.applyFilter();
    }

    // Delete product and update state locally
    deleteProduct(id: number): void {
        this.productService.delete(id).subscribe({
            next: () => {
                const updatedProducts = this.currentState.products.filter(p => p.id !== id);
                this.updateState({ products: updatedProducts });
                this.applyFilter();
                this.toastService.success('Succès', 'Produit supprimé');
            },
            error: () => this.toastService.error('Erreur', 'Échec de la suppression')
        });
    }

    // Internal helper to update state immutably
    private updateState(patch: Partial<ProductState>): void {
        this.state.next({ ...this.currentState, ...patch });
    }

    // Centralized filtering logic
    private applyFilter(): void {
        const { products, searchTerm } = this.currentState;
        const term = searchTerm.toLowerCase();

        const filtered = products.filter(p =>
            p.name.toLowerCase().includes(term) ||
            p.sku.toLowerCase().includes(term) ||
            p.description.toLowerCase().includes(term)
        );

        this.updateState({ filteredProducts: filtered });
    }
}
