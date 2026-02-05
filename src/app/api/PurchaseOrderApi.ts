import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';

@Injectable({
    providedIn: 'root'
})
export class PurchaseOrderApi {
    private apiUrl = `${environment.apiUrl}/api/purchase-orders`;

    constructor(private http: HttpClient) { }

    create(order: any): Observable<any> {
        return this.http.post(this.apiUrl, order);
    }

    cancel(purchaseId: number): Observable<any> {
        return this.http.put(`${this.apiUrl}/${purchaseId}/cancel`, {});
    }

    approve(purchaseId: number, warehouseId: number): Observable<any> {
        return this.http.put(`${this.apiUrl}/${purchaseId}/approve/${warehouseId}`, {});
    }

    findAll(): Observable<any> {
        return this.http.get(this.apiUrl);
    }
}
