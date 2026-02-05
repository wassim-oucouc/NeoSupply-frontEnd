import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';
import { Inventory } from '../models/inventory.model';

@Injectable({
    providedIn: 'root'
})
export class InventoryApi {
    private apiUrl = `${environment.apiUrl}/api/inventories`;

    constructor(private http: HttpClient) { }

    // Create inventory
    create(inventory: Inventory): Observable<any> {
        return this.http.post(this.apiUrl, inventory);
    }


    // Update inventory by ID
    update(id: number, inventory: Inventory): Observable<any> {
        return this.http.put(`${this.apiUrl}/${id}`, inventory);
    }

    // Update inventory by product and warehouse
    updateByProductWarehouse(inventory: Inventory): Observable<any> {
        return this.http.put(`${this.apiUrl}/update-by-product-warehouse`, inventory);
    }

    // Get all inventories
    findAll(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl);
    }

    // Get inventory by ID
    findById(id: number): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/${id}`);
    }

    // Get inventory by product ID
    findByProductId(productId: number): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/product/${productId}`);
    }

    // Get inventory by product and warehouse
    findByProductAndWarehouse(productId: number, warehouseId: number): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/product/${productId}/warehouse/${warehouseId}`);
    }

    // Get product quantity by warehouse
    getProductQuantity(productId: number, warehouseId: number): Observable<any> {
        const params = new HttpParams()
            .set('productId', productId.toString())
            .set('warehouseId', warehouseId.toString());
        return this.http.get<any>(`${this.apiUrl}/quantity`, { params });
    }

    // Delete inventory
    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    // Transform quantity (reserved to available)
    transformQuantity(productId: number, quantityOnHand: number, quantityReserved: number): Observable<any> {
        const params = new HttpParams()
            .set('productId', productId.toString())
            .set('quantityOnHand', quantityOnHand.toString())
            .set('quantityReserved', quantityReserved.toString());
        return this.http.post<any>(`${this.apiUrl}/transform-quantity`, null, { params });
    }
}
