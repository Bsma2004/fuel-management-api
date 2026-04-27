import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { VentaCombustibleService } from './venta-combustible.service';
import { CreateVentaCombustibleDto, UpdateVentaCombustibleDto } from './venta-combustible.dto';

@Controller('ventas-combustible')
export class VentaCombustibleController {
  constructor(private readonly ventaService: VentaCombustibleService) {}

  @Post()
  create(@Body() createDto: CreateVentaCombustibleDto) {
    return this.ventaService.create(createDto);
  }

  @Get()
  findAll() {
    return this.ventaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ventaService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdateVentaCombustibleDto) {
    return this.ventaService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.ventaService.remove(id);
  }
}
