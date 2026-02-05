import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';

@Injectable({
    providedIn: 'root'
})
export class ProductApi {
    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    create(product: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/api/products/create`, product);
    }

    getDetails(id: number): Observable<any> {
        return this.http.get(`${this.apiUrl}/api/products/${id}`);
    }

    update(id: number, product: any): Observable<any> {
        return this.http.put(`${this.apiUrl}/api/products/${id}`, product);
    }

    delete(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/api/products/${id}`);
    }

    deactivate(sku: string): Observable<any> {
        return this.http.patch(`${this.apiUrl}/api/products/${sku}/deactivate`, {});
    }

    findAll(): Observable<any> {
        return this.http.get(`${this.apiUrl}/api/products`);
    }
}
