import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioCompradorService } from './usuario-comprador.service';
import { UsuarioCompradorController } from './usuario-comprador.controller';
import { UsuarioComprador } from './usuario-comprador.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UsuarioComprador])],
  controllers: [UsuarioCompradorController],
  providers: [UsuarioCompradorService],
  exports: [UsuarioCompradorService, TypeOrmModule],
})
export class UsuarioCompradorModule {}
