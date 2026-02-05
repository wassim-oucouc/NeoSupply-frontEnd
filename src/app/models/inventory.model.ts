export interface ProductDtoResponse {
    id: number;
    sku: string;
    name: string;
    description: string;
    price: number;
    active: boolean;
}

export interface WarehouseDtoResponse {
    id: number;
    code: string;
    name: string;
    location: string;
}

export interface Inventory {
    id?: number;
    quantityOnHand: number;
    quantityReserved: number;
    productId: number;
    warehouseId: number;
}

// Response DTO with nested objects
export interface InventoryResponse extends Inventory {
    id: number; // Make mandatory in response
    productDtoResponse: ProductDtoResponse;
    warehouseDtoResponse: WarehouseDtoResponse;

    // Flat fields for fallback compatibility (inherited from Inventory)
    // Additional display-only fields
    productName?: string;
    productSku?: string;
    warehouseName?: string;
    warehouseCode?: string;
    supplierName?: string;
    supplierId?: number;
}
