import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PackRequestDto } from '../dto/pack-request.dto';
import { CreateOrderService } from '../services/create-order.service';
import { Product } from '../entites/product.entity';

@ApiTags('packing')
@Controller('packing')
export class PackController {
  constructor(private readonly createService: CreateOrderService) {}

  @Post('pack-orders')
  packOrders(@Body() body: PackRequestDto) {
    return body.orders.map((o) =>
      this.createService.execute(
        o.orderId,
        o.products.map(
          (p) =>
            new Product(p.id ?? '', p.name ?? '', {
              h: p.altura,
              w: p.largura,
              d: p.comprimento,
            }),
        ),
      ),
    );
  }
}
