export interface PurchaseOrderLine {
    id?: number;
    quantity: number;
    unitPrice: number;
    quantityToOrder: number;
    productId: number;
    purchaseId?: number;
}
