import { Box } from '../entites/box.entity';
import { Order, PackedBox } from '../entites/order.entity';
import { Product } from '../entites/product.entity';

export class PackOrderUseCase {
  private BOX_TYPES: Box[] = [
    new Box(1, 'Caixa 1', { h: 30, w: 40, d: 80 }),
    new Box(2, 'Caixa 2', { h: 50, w: 50, d: 40 }),
    new Box(3, 'Caixa 3', { h: 50, w: 80, d: 60 }),
  ];

  private fits(box: Box, product: Product): boolean {
    return (
      product.dims.h <= box.dims.h &&
      product.dims.w <= box.dims.w &&
      product.dims.d <= box.dims.d
    );
  }

  private chooseBox(product: Product): Box | null {
    const candidates = this.BOX_TYPES.filter((b) => this.fits(b, product));
    if (!candidates.length) return null;
    return candidates.sort((a, b) => a.volume - b.volume)[0];
  }

  execute(orderId: string, products: Product[]): Order {
    const boxes: { type: Box; items: Product[] }[] = [];

    for (const prod of products) {
      let placed = false;
      for (const box of boxes) {
        if (this.fits(box.type, prod)) {
          box.items.push(prod);
          placed = true;
          break;
        }
      }
      if (!placed) {
        const chosen = this.chooseBox(prod);
        if (!chosen)
          throw new Error(`Produto ${prod.id} não cabe em nenhuma caixa.`);
        boxes.push({ type: chosen, items: [prod] });
      }
    }

    const packedBoxes = boxes.map(
      (b, i) =>
        new PackedBox(`box-${i + 1}`, b.type.name, b.type.dims, b.items),
    );

    return new Order(orderId, packedBoxes);
  }
}
