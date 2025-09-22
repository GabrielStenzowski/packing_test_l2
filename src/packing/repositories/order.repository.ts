import { Order } from '../entites/order.entity';

export class OrderRepository {
  private orders: Order[] = [];

  save(order: Order) {
    this.orders.push(order);
  }

  list(): Order[] {
    return this.orders;
  }
}
