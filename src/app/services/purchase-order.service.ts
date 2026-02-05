import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';
import { PurchaseOrder, PurchaseOrderResponse } from '../models/purchase-order.model';

@Injectable({
    providedIn: 'root'
})
export class PurchaseOrderService {
    private apiUrl = `${environment.apiUrl}/api/purchase-orders`;

    constructor(private http: HttpClient) { }

    // Get all purchase orders
    findAll(): Observable<PurchaseOrderResponse[]> {
        return this.http.get<PurchaseOrderResponse[]>(this.apiUrl);
    }

    findById(id: number): Observable<PurchaseOrderResponse> {
        return this.http.get<PurchaseOrderResponse>(`${this.apiUrl}/${id}`);
    }

    // Create purchase order
    create(purchaseOrder: PurchaseOrder): Observable<PurchaseOrderResponse> {
        return this.http.post<PurchaseOrderResponse>(this.apiUrl, purchaseOrder);
    }

    update(id: number, purchaseOrder: PurchaseOrder): Observable<PurchaseOrderResponse> {
        return this.http.put<PurchaseOrderResponse>(`${this.apiUrl}/${id}`, purchaseOrder);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    // Approve purchase order with warehouse ID
    approve(purchaseId: number, warehouseId: number): Observable<PurchaseOrderResponse> {
        return this.http.put<PurchaseOrderResponse>(`${this.apiUrl}/${purchaseId}/approve/${warehouseId}`, {});
    }

    // Cancel purchase order
    cancel(purchaseId: number): Observable<PurchaseOrderResponse> {
        return this.http.put<PurchaseOrderResponse>(`${this.apiUrl}/${purchaseId}/cancel`, {});
    }
}
