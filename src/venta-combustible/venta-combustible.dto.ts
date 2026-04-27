import { IsBoolean, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class CreateVentaCombustibleDto {
  @IsNumber()
  @IsNotEmpty()
  estacionId: number;

  @IsNumber()
  @IsNotEmpty()
  compradorId: number;

  @IsNumber()
  @IsNotEmpty()
  litros: number;

  @IsNumber()
  @IsNotEmpty()
  precioUnitario: number;

  @IsNumber()
  @IsNotEmpty()
  total: number;

  @IsBoolean()
  @IsOptional()
  subsidioAplicado?: boolean;
}

export class UpdateVentaCombustibleDto {
  @IsNumber()
  @IsOptional()
  estacionId?: number;

  @IsNumber()
  @IsOptional()
  compradorId?: number;

  @IsNumber()
  @IsOptional()
  litros?: number;

  @IsNumber()
  @IsOptional()
  precioUnitario?: number;

  @IsNumber()
  @IsOptional()
  total?: number;

  @IsBoolean()
  @IsOptional()
  subsidioAplicado?: boolean;
}
