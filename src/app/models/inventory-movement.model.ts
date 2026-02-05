export enum MovementType {
    IN = 'IN',
    OUT = 'OUT',
    ADJUSTMENT = 'ADJUSTMENT',
    TRANSFER = 'TRANSFER'
}

export interface InventoryMovement {
    id?: number;
    type: MovementType;
    quantity: number;
    movementDate: string;
    productId: number;
    warehouseId: number;
}

// Response DTO with additional display fields
export interface InventoryMovementResponse extends InventoryMovement {
    productName?: string;
    productSku?: string;
    warehouseName?: string;
    warehouseCode?: string;
}
