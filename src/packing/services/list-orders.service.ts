import { Injectable } from '@nestjs/common';
import { OrderRepository } from '../repositories/order.repository';
import { Order } from '../entites/order.entity';

@Injectable()
export class ListOrdersService {
  constructor(private readonly repository: OrderRepository) {}

  execute(): Order[] {
    return this.repository.list();
  }
}
