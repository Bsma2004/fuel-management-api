import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { SolicitudAbastecimientoService } from './solicitud-abastecimiento.service';
import { CreateSolicitudAbastecimientoDto, UpdateSolicitudAbastecimientoDto } from './solicitud-abastecimiento.dto';

@Controller('solicitudes-abastecimiento')
export class SolicitudAbastecimientoController {
  constructor(private readonly solicitudService: SolicitudAbastecimientoService) {}

  @Post()
  create(@Body() createDto: CreateSolicitudAbastecimientoDto) {
    return this.solicitudService.create(createDto);
  }

  @Get()
  findAll() {
    return this.solicitudService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.solicitudService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdateSolicitudAbastecimientoDto) {
    return this.solicitudService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.solicitudService.remove(id);
  }
}
