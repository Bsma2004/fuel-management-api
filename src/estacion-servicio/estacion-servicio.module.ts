import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstacionServicioService } from './estacion-servicio.service';
import { EstacionServicioController } from './estacion-servicio.controller';
import { EstacionServicio } from './estacion-servicio.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EstacionServicio])],
  controllers: [EstacionServicioController],
  providers: [EstacionServicioService],
  exports: [EstacionServicioService, TypeOrmModule],
})
export class EstacionServicioModule {}
