import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Supplier } from '../models/supplier.model';
import { SupplierApi } from '../api/SupplierApi';

@Injectable({
    providedIn: 'root'
})
export class SupplierService {

    constructor(private supplierApi: SupplierApi) { }

    findAll(): Observable<Supplier[]> {
        return this.supplierApi.findAll();
    }

    findById(id: number): Observable<Supplier> {
        return this.supplierApi.findById(id);
    }

    create(supplier: Supplier): Observable<Supplier> {
        return this.supplierApi.create(supplier);
    }

    update(id: number, supplier: Supplier): Observable<Supplier> {
        return this.supplierApi.update(id, supplier);
    }

    delete(id: number): Observable<void> {
        return this.supplierApi.delete(id);
    }
}
