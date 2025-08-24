import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Order, OrderStatus } from '../shared/models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private ordersSubject = new BehaviorSubject<Order[]>([]);
  orders$ = this.ordersSubject.asObservable();

  placeOrder(o: Omit<Order, 'id'|'createdAt'>) {
    const order: Order = { ...o, id: Date.now(), createdAt: new Date() };
    this.ordersSubject.next([...this.ordersSubject.value, order]);
  }

  updateStatus(id: number, status: OrderStatus) {
    this.ordersSubject.next(this.ordersSubject.value.map(o => o.id === id ? { ...o, status } : o));
  }
}
