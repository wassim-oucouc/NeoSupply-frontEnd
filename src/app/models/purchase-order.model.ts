import { Supplier } from './supplier.model';
import { ProductDtoResponse } from './inventory.model';

export interface SupplierDtoResponse {
    id: number;
    name: string;
    contact?: string;
    email?: string;
}

export interface PurchaseOrderLineResponse {
    id?: number;
    quantity: number;
    unitPrice: number;
    productDtoResponses: ProductDtoResponse;
}

export interface PurchaseOrderResponse {
    id: number;
    orderDate?: string | number[];
    status: string;
    supplierDtoResponse: SupplierDtoResponse;
    purchaseOrderLineDtoResponseList: PurchaseOrderLineResponse[];
}

export interface PurchaseOrder {
    id?: number;
    orderDate?: string;
    status?: string;
    supplierId: number;
    purchaseOrderLineDTOList: any[];
}
