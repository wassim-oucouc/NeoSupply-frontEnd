import { SalesOrderLine } from './sales-order-line.model';
import { User } from './user.model';
import { Warehouse } from './warehouse.model';

export interface SalesOrder {
    id?: number;
    status: string;
    createdAt: string | number;
    clientId: number;
    warehouseId: number;
    salesOrderLineDTOS: SalesOrderLine[];
}

// Response DTO with additional display fields
export interface SalesOrderResponse extends SalesOrder {
    clientName?: string;
    clientEmail?: string;
    warehouseName?: string;
    warehouseCode?: string;
    carrierName?: string;
    carrierId?: number;
    totalAmount?: number;
    totalItems?: number;
    clientDtoResponse?: User;
    warehouseDtoResponse?: Warehouse;
    salesOrderLineDtoResponses?: SalesOrderLine[];
}

export interface SalesOrderPage {
    content: SalesOrderResponse[];
    totalElements: number;
    totalPages: number;
    number: number;
    size: number;
    first: boolean;
    last: boolean;
}
