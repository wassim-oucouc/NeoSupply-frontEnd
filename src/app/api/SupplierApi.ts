import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';

@Injectable({
    providedIn: 'root'
})
export class SupplierApi {
    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    findAll(): Observable<any> {
        return this.http.get(`${this.apiUrl}/api/suppliers`);
    }

    findById(id: number): Observable<any> {
        return this.http.get(`${this.apiUrl}/api/suppliers/${id}`);
    }

    create(supplier: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/api/suppliers`, supplier);
    }

    update(id: number, supplier: any): Observable<any> {
        return this.http.put(`${this.apiUrl}/api/suppliers/${id}`, supplier);
    }

    delete(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/api/suppliers/${id}`);
    }
}
