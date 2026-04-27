import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { EntidadReguladoraService } from './entidad-reguladora.service';
import { CreateEntidadReguladoraDto, UpdateEntidadReguladoraDto } from './entidad-reguladora.dto';

@Controller('entidades-reguladoras')
export class EntidadReguladoraController {
  constructor(private readonly entidadReguladoraService: EntidadReguladoraService) {}

  @Post()
  create(@Body() createDto: CreateEntidadReguladoraDto) {
    return this.entidadReguladoraService.create(createDto);
  }

  @Get()
  findAll() {
    return this.entidadReguladoraService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.entidadReguladoraService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdateEntidadReguladoraDto) {
    return this.entidadReguladoraService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.entidadReguladoraService.remove(id);
  }
}
