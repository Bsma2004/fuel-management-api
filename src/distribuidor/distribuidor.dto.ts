import { IsString, IsNotEmpty, IsNumber, IsBoolean, IsOptional } from 'class-validator';

export class CreateDistribuidorDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  nit: string;

  @IsString()
  @IsNotEmpty()
  ciudad: string;

  @IsNumber()
  @IsNotEmpty()
  capacidadTanques: number;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}

export class UpdateDistribuidorDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  nit?: string;

  @IsString()
  @IsOptional()
  ciudad?: string;

  @IsNumber()
  @IsOptional()
  capacidadTanques?: number;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}
