import { Module } from '@nestjs/common';
import { PackController } from './controllers/pack.controller';
import { OrdersController } from './controllers/orders.controller';
import { CreateOrderService } from './services/create-order.service';
import { ListOrdersService } from './services/list-orders.service';
import { PackOrderUseCase } from './use-cases/pack-order.use-case';
import { OrderRepository } from './repositories/order.repository';

@Module({
  controllers: [PackController, OrdersController],
  providers: [
    OrderRepository,
    PackOrderUseCase,
    CreateOrderService,
    ListOrdersService,
  ],
})
export class PackingModule {}
