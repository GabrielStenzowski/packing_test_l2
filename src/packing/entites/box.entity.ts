export type Dims = { h: number; w: number; d: number };

export class Box {
  constructor(
    public id: number,
    public name: string,
    public dims: Dims,
  ) {}

  get volume(): number {
    return this.dims.h * this.dims.w * this.dims.d;
  }
}
