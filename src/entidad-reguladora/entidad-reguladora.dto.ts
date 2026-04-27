import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class CreateEntidadReguladoraDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  pais: string;

  @IsNumber()
  @IsNotEmpty()
  valorDecretoCombustible: number;

  @IsString()
  @IsOptional()
  descripcion?: string;
}

export class UpdateEntidadReguladoraDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  pais?: string;

  @IsNumber()
  @IsOptional()
  valorDecretoCombustible?: number;

  @IsString()
  @IsOptional()
  descripcion?: string;
}
