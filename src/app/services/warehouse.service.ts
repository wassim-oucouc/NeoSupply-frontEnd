import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';
import { Warehouse } from '../models/warehouse.model';
import {WarehouseApi} from '../api/WarehouseApi';

@Injectable({
    providedIn: 'root'
})
export class WarehouseService {

    constructor(private warehouseApi : WarehouseApi) { }

    findAll(): Observable<any> {
        return this.warehouseApi.findAll();
    }

    findById(id: number): Observable<any> {
        return this.warehouseApi.findById(id);
    }

    create(warehouse: Warehouse): Observable<any> {
        return this.warehouseApi.create(warehouse);
    }

    update(id: number, warehouse: Warehouse): Observable<any> {
        return this.warehouseApi.update(id, warehouse);
    }

    delete(id: number): Observable<void> {
        return this.warehouseApi.delete(id);
    }
}
