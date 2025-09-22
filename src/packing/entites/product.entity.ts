import { Dims } from './box.entity';

export class Product {
  constructor(
    public id: string,
    public name: string,
    public dims: Dims,
  ) {}

  get volume(): number {
    return this.dims.h * this.dims.w * this.dims.d;
  }
}
