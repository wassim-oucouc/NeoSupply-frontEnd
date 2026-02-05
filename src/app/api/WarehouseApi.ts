import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';

@Injectable({
    providedIn: 'root'
})
export class WarehouseApi {
    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    findAll(): Observable<any> {
        return this.http.get(`${this.apiUrl}/api/warehouses`);
    }

    findById(id: number): Observable<any> {
        return this.http.get(`${this.apiUrl}/api/warehouses/${id}`);
    }

    create(warehouse: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/api/warehouses`, warehouse);
    }

    update(id: number, warehouse: any): Observable<any> {
        return this.http.put(`${this.apiUrl}/api/warehouses/${id}`, warehouse);
    }

    delete(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/api/warehouses/${id}`);
    }
}
