export interface Shipment {
    id?: number;
    shipmentStatus: string;
    trackingNumber?: string;
    shippedAt?: string;
    deliveredAt?: string;
    carrierId: number;
}
