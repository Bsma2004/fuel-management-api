import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { UsuarioCompradorService } from './usuario-comprador.service';
import { CreateUsuarioCompradorDto, UpdateUsuarioCompradorDto } from './usuario-comprador.dto';

@Controller('usuarios-compradores')
export class UsuarioCompradorController {
  constructor(private readonly usuarioCompradorService: UsuarioCompradorService) {}

  @Post()
  create(@Body() createDto: CreateUsuarioCompradorDto) {
    return this.usuarioCompradorService.create(createDto);
  }

  @Get()
  findAll() {
    return this.usuarioCompradorService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usuarioCompradorService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdateUsuarioCompradorDto) {
    return this.usuarioCompradorService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usuarioCompradorService.remove(id);
  }
}
