export type OrderStatus = 'pending' | 'paid' | 'packed' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: number;
  productId: number;
  buyerId: number;
  status: OrderStatus;
  createdAt: Date;
  trackingCode?: string;
  qty: number;
  total: number;
}
