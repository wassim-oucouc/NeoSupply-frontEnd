import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';
import { InventoryMovement } from '../models/inventory-movement.model';

@Injectable({
    providedIn: 'root'
})
export class InventoryMovementService {
    private apiUrl = `${environment.apiUrl}api/inventory-movements`;

    constructor(private http: HttpClient) { }

    findAll(): Observable<InventoryMovement[]> {
        return this.http.get<InventoryMovement[]>(`${this.apiUrl}/`);
    }

    findById(id: number): Observable<InventoryMovement> {
        return this.http.get<InventoryMovement>(`${this.apiUrl}/${id}`);
    }

    findByWarehouseId(warehouseId: number): Observable<InventoryMovement[]> {
        return this.http.get<InventoryMovement[]>(`${this.apiUrl}/warehouse/${warehouseId}`);
    }

    findByProductId(productId: number): Observable<InventoryMovement[]> {
        return this.http.get<InventoryMovement[]>(`${this.apiUrl}/product/${productId}`);
    }

    create(movement: InventoryMovement): Observable<InventoryMovement> {
        return this.http.post<InventoryMovement>(`${this.apiUrl}/`, movement);
    }
}
