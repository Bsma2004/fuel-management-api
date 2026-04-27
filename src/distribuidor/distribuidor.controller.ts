import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { DistribuidorService } from './distribuidor.service';
import { CreateDistribuidorDto, UpdateDistribuidorDto } from './distribuidor.dto';

@Controller('distribuidores')
export class DistribuidorController {
  constructor(private readonly distribuidorService: DistribuidorService) {}

  @Post()
  create(@Body() createDto: CreateDistribuidorDto) {
    return this.distribuidorService.create(createDto);
  }

  @Get()
  findAll() {
    return this.distribuidorService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.distribuidorService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdateDistribuidorDto) {
    return this.distribuidorService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.distribuidorService.remove(id);
  }
}
