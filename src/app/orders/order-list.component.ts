import { Component } from '@angular/core';
import { OrderService } from './order.service';
import { Order, OrderStatus } from '../shared/models/order.model';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html'
})
// ...existing code...
export class OrderListComponent {
  displayedColumns = ['id','productId','qty','total','status','actions'];
  orders$: any;
  statuses: OrderStatus[] = ['pending','paid','packed','shipped','delivered','cancelled'];
  constructor(private os: OrderService) {
    this.orders$ = this.os.orders$;
  }
  setStatus(o: Order, s: OrderStatus){ this.os.updateStatus(o.id, s); }
}
// ...existing code...