import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { InventoryApi } from '../api/InventoryApi';
import { Inventory, InventoryResponse } from '../models/inventory.model';

@Injectable({
    providedIn: 'root'
})
export class InventoryService {

    constructor(private inventoryApi: InventoryApi) { }

    findAll(): Observable<InventoryResponse[]> {
        return this.inventoryApi.findAll();
    }

    findById(id: number): Observable<InventoryResponse> {
        return this.inventoryApi.findById(id);
    }

    findByProductId(productId: number): Observable<InventoryResponse[]> {
        return this.inventoryApi.findByProductId(productId);
    }

    findByProductAndWarehouse(productId: number, warehouseId: number): Observable<InventoryResponse> {
        return this.inventoryApi.findByProductAndWarehouse(productId, warehouseId);
    }

    getProductQuantity(productId: number, warehouseId: number): Observable<any> {
        return this.inventoryApi.getProductQuantity(productId, warehouseId);
    }

    create(inventory: Inventory): Observable<InventoryResponse> {
        return this.inventoryApi.create(inventory);
    }

    update(id: number, inventory: Inventory): Observable<InventoryResponse> {
        return this.inventoryApi.update(id, inventory);
    }

    updateByProductWarehouse(inventory: Inventory): Observable<InventoryResponse> {
        return this.inventoryApi.updateByProductWarehouse(inventory);
    }

    delete(id: number): Observable<void> {
        return this.inventoryApi.delete(id);
    }

    transformQuantity(productId: number, quantityOnHand: number, quantityReserved: number): Observable<any> {
        return this.inventoryApi.transformQuantity(productId, quantityOnHand, quantityReserved);
    }
}
