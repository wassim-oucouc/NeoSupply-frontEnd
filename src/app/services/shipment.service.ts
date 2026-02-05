import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';
import { Shipment } from '../models/shipment.model';

@Injectable({
    providedIn: 'root'
})
export class ShipmentService {
    private apiUrl = `${environment.apiUrl}api/shipments`;

    constructor(private http: HttpClient) { }

    findAll(): Observable<Shipment[]> {
        return this.http.get<Shipment[]>(`${this.apiUrl}/`);
    }

    findById(id: number): Observable<Shipment> {
        return this.http.get<Shipment>(`${this.apiUrl}/${id}`);
    }

    create(shipment: Shipment): Observable<Shipment> {
        return this.http.post<Shipment>(`${this.apiUrl}/`, shipment);
    }

    update(id: number, shipment: Shipment): Observable<Shipment> {
        return this.http.put<Shipment>(`${this.apiUrl}/${id}`, shipment);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    updateStatus(id: number, status: string): Observable<Shipment> {
        return this.http.patch<Shipment>(`${this.apiUrl}/${id}/status`, { status });
    }
}
