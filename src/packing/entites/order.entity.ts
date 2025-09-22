import { Product } from './product.entity';
import { Dims } from './box.entity';

export class PackedBox {
  constructor(
    public boxInstanceId: string,
    public boxType: string,
    public dimensions: Dims,
    public products: Product[],
  ) {}
}

export class Order {
  constructor(
    public orderId: string,
    public boxes: PackedBox[] = [],
  ) {}
}
