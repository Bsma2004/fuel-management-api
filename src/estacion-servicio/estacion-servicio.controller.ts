import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { EstacionServicioService } from './estacion-servicio.service';
import { CreateEstacionServicioDto, UpdateEstacionServicioDto } from './estacion-servicio.dto';

@Controller('estaciones-servicio')
export class EstacionServicioController {
  constructor(private readonly estacionServicioService: EstacionServicioService) {}

  @Post()
  create(@Body() createDto: CreateEstacionServicioDto) {
    return this.estacionServicioService.create(createDto);
  }

  @Get()
  findAll() {
    return this.estacionServicioService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.estacionServicioService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdateEstacionServicioDto) {
    return this.estacionServicioService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.estacionServicioService.remove(id);
  }
}
