import { Controller, Post, Get, Body } from '@nestjs/common';
import { ProcedimientosService } from './procedimientos.service';
import {
  AplicarDecretoDto,
  AbastecerDto,
  AsignarPrecioDto,
  VenderDto,
  AplicarSubsidioDto,
} from './procedimientos.dto';

@Controller('procedimientos')
export class ProcedimientosController {
  constructor(private readonly procedimientosService: ProcedimientosService) {}

  @Post('aplicar-decreto')
  aplicarDecreto(@Body() dto: AplicarDecretoDto) {
    return this.procedimientosService.aplicarDecreto(dto);
  }

  @Post('abastecer')
  abastecer(@Body() dto: AbastecerDto) {
    return this.procedimientosService.abastecer(dto);
  }

  @Post('asignar-precio')
  asignarPrecio(@Body() dto: AsignarPrecioDto) {
    return this.procedimientosService.asignarPrecio(dto);
  }

  @Post('vender')
  vender(@Body() dto: VenderDto) {
    return this.procedimientosService.vender(dto);
  }

  @Post('aplicar-subsidio')
  aplicarSubsidio(@Body() dto: AplicarSubsidioDto) {
    return this.procedimientosService.aplicarSubsidio(dto);
  }

  @Get('estadisticas')
  obtenerEstadisticas() {
    return this.procedimientosService.obtenerEstadisticas();
  }
}
