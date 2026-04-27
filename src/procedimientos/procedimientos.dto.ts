import { IsNumber, IsNotEmpty, IsBoolean } from 'class-validator';

export class AplicarDecretoDto {
  @IsNumber()
  @IsNotEmpty()
  entidadId: number;

  @IsNumber()
  @IsNotEmpty()
  nuevoPrecio: number;
}

export class AbastecerDto {
  @IsNumber()
  @IsNotEmpty()
  solicitudId: number;
}

export class AsignarPrecioDto {
  @IsNumber()
  @IsNotEmpty()
  estacionId: number;

  @IsNumber()
  @IsNotEmpty()
  precio: number;
}

export class VenderDto {
  @IsNumber()
  @IsNotEmpty()
  estacionId: number;

  @IsNumber()
  @IsNotEmpty()
  compradorId: number;

  @IsNumber()
  @IsNotEmpty()
  litros: number;
}

export class AplicarSubsidioDto {
  @IsNumber()
  @IsNotEmpty()
  compradorId: number;
}
