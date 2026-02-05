import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';
import { Carrier, CarrierDTO } from '../models/carrier.model';

@Injectable({
    providedIn: 'root'
})
export class CarrierService {
    private apiUrl = `${environment.apiUrl}/api/carriers`;

    constructor(private http: HttpClient) { }

    create(carrierDTO: CarrierDTO): Observable<Carrier> {
        return this.http.post<Carrier>(this.apiUrl, carrierDTO);
    }

    update(id: number, carrierDTO: CarrierDTO): Observable<Carrier> {
        return this.http.put<Carrier>(`${this.apiUrl}/${id}`, carrierDTO);
    }

    findAll(): Observable<Carrier[]> {
        return this.http.get<Carrier[]>(this.apiUrl);
    }

    findById(id: number): Observable<Carrier> {
        return this.http.get<Carrier>(`${this.apiUrl}/${id}`);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    activateCarrier(id: number): Observable<Carrier> {
        return this.http.post<Carrier>(`${this.apiUrl}/${id}/activate`, {});
    }

    deactivateCarrier(id: number): Observable<Carrier> {
        return this.http.post<Carrier>(`${this.apiUrl}/${id}/deactivate`, {});
    }

    assignShipments(id: number, shipmentIds: number[]): Observable<Carrier> {
        return this.http.post<Carrier>(`${this.apiUrl}/${id}/assign-shipments`, shipmentIds);
    }
}
