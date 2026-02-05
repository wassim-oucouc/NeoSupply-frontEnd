import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';
import { SalesOrder, SalesOrderPage } from '../models/sales-order.model';

@Injectable({
    providedIn: 'root'
})
export class SalesOrderApi {
    private apiUrl = `${environment.apiUrl}/api/sales-orders`;

    constructor(private http: HttpClient) { }

    // Create sales order
    create(order: SalesOrder): Observable<any> {
        return this.http.post(this.apiUrl, order);
    }

    // Approve sales order with carrier (Admin only)
    approve(id: number, carrierId: number): Observable<any> {
        return this.http.post(`${this.apiUrl}/${id}/approve?carrierId=${carrierId}`, {});
    }

    // Get all sales orders with pagination
    findAllPaginated(page: number, size: number): Observable<SalesOrderPage> {
        // Backend specific mapping: size query param is the page index, page query param is the page size
        const params = new HttpParams()
            .set('size', page.toString())
            .set('page', size.toString());
        return this.http.get<SalesOrderPage>(`${this.apiUrl}/page`, { params });
    }

    // Get all sales orders (without pagination)
    findAll(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl);
    }

    // Get sales order by ID
    findById(id: number): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/${id}`);
    }

    // Get sales orders by client ID
    findByClientId(clientId: number): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/client/${clientId}`);
    }

    // Cancel sales order (Manager/Client)
    cancel(id: number): Observable<any> {
        return this.http.put(`${this.apiUrl}/cancel/${id}`, {});
    }

    // Update sales order
    update(id: number, order: SalesOrder): Observable<any> {
        return this.http.put(`${this.apiUrl}/${id}`, order);
    }

    // Delete sales order (Admin only)
    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
