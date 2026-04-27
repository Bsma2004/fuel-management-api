import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class CreateEstacionServicioDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  direccion: string;

  @IsString()
  @IsNotEmpty()
  ciudad: string;

  @IsNumber()
  @IsOptional()
  inventarioActual?: number;

  @IsNumber()
  @IsNotEmpty()
  precioVenta: number;

  @IsNumber()
  @IsNotEmpty()
  distribuidorId: number;
}

export class UpdateEstacionServicioDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  direccion?: string;

  @IsString()
  @IsOptional()
  ciudad?: string;

  @IsNumber()
  @IsOptional()
  inventarioActual?: number;

  @IsNumber()
  @IsOptional()
  precioVenta?: number;

  @IsNumber()
  @IsOptional()
  distribuidorId?: number;
}
