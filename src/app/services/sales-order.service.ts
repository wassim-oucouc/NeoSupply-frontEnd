import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SalesOrderApi } from '../api/SalesOrderApi';
import { SalesOrder, SalesOrderPage, SalesOrderResponse } from '../models/sales-order.model';

@Injectable({
    providedIn: 'root'
})
export class SalesOrderService {

    constructor(private salesOrderApi: SalesOrderApi) { }

    findAll(): Observable<SalesOrderResponse[]> {
        return this.salesOrderApi.findAll();
    }

    findAllPaginated(page: number = 1, size: number = 10): Observable<SalesOrderPage> {
        return this.salesOrderApi.findAllPaginated(page, size);
    }

    findById(id: number): Observable<SalesOrderResponse> {
        return this.salesOrderApi.findById(id);
    }

    findByClientId(clientId: number): Observable<SalesOrderResponse[]> {
        return this.salesOrderApi.findByClientId(clientId);
    }

    create(salesOrder: SalesOrder): Observable<SalesOrderResponse> {
        return this.salesOrderApi.create(salesOrder);
    }

    update(id: number, salesOrder: SalesOrder): Observable<SalesOrderResponse> {
        return this.salesOrderApi.update(id, salesOrder);
    }

    delete(id: number): Observable<void> {
        return this.salesOrderApi.delete(id);
    }

    approve(id: number, carrierId: number): Observable<SalesOrderResponse> {
        return this.salesOrderApi.approve(id, carrierId);
    }

    cancel(id: number): Observable<SalesOrderResponse> {
        return this.salesOrderApi.cancel(id);
    }
}
