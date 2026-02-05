import { Product } from './product.model';

export interface SalesOrderLine {
    id?: number;
    quantity: number;
    quantityToOrder: number;
    price: number;
    productId: number;
    salesOrderId: number;
    productName?: string;
    productSku?: string;
    productDtoResponse?: Product;
}
