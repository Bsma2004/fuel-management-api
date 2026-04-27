import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class CreateSolicitudAbastecimientoDto {
  @IsNumber()
  @IsNotEmpty()
  distribuidorId: number;

  @IsNumber()
  @IsNotEmpty()
  estacionId: number;

  @IsNumber()
  @IsNotEmpty()
  cantidadSolicitada: number;

  @IsString()
  @IsOptional()
  estado?: string;
}

export class UpdateSolicitudAbastecimientoDto {
  @IsNumber()
  @IsOptional()
  distribuidorId?: number;

  @IsNumber()
  @IsOptional()
  estacionId?: number;

  @IsNumber()
  @IsOptional()
  cantidadSolicitada?: number;

  @IsString()
  @IsOptional()
  estado?: string;
}
