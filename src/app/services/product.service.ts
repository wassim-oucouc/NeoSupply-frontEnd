import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductApi } from '../api/ProductApi';

@Injectable({
    providedIn: 'root'
})
export class ProductService {

    constructor(private productApi: ProductApi) { }

    create(product: any): Observable<any> {
        return this.productApi.create(product);
    }

    getDetails(id: number): Observable<any> {
        return this.productApi.getDetails(id);
    }

    update(id: number, product: any): Observable<any> {
        return this.productApi.update(id, product);
    }

    delete(id: number): Observable<any> {
        return this.productApi.delete(id);
    }

    deactivate(sku: string): Observable<any> {
        return this.productApi.deactivate(sku);
    }

    findAll(): Observable<any> {
        return this.productApi.findAll();
    }
}
