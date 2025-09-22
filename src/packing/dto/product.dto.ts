import { IsNumber, IsOptional, IsString } from 'class-validator';

export class ProductDto {
  @IsOptional() @IsString() id?: string;
  @IsOptional() @IsString() name?: string;
  @IsNumber() altura: number;
  @IsNumber() largura: number;
  @IsNumber() comprimento: number;
}
