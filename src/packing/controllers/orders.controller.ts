import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ListOrdersService } from '../services/list-orders.service';

@ApiTags('packing')
@Controller('packing')
export class OrdersController {
  constructor(private readonly listService: ListOrdersService) {}

  @Get('orders')
  getOrders() {
    return this.listService.execute();
  }
}
