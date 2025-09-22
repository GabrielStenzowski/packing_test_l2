import { Injectable } from '@nestjs/common';
import { OrderRepository } from '../repositories/order.repository';
import { Product } from '../entites/product.entity';
import { PackOrderUseCase } from '../use-cases/pack-order.use-case';
import { Order } from '../entites/order.entity';

@Injectable()
export class CreateOrderService {
  constructor(
    private readonly repository: OrderRepository,
    private readonly packUseCase: PackOrderUseCase,
  ) {}

  execute(orderId: string, products: Product[]): Order {
    const packedOrder = this.packUseCase.execute(orderId, products);
    this.repository.save(packedOrder);
    return packedOrder;
  }
}
