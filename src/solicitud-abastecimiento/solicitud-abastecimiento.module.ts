import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SolicitudAbastecimientoService } from './solicitud-abastecimiento.service';
import { SolicitudAbastecimientoController } from './solicitud-abastecimiento.controller';
import { SolicitudAbastecimiento } from './solicitud-abastecimiento.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SolicitudAbastecimiento])],
  controllers: [SolicitudAbastecimientoController],
  providers: [SolicitudAbastecimientoService],
  exports: [SolicitudAbastecimientoService, TypeOrmModule],
})
export class SolicitudAbastecimientoModule {}
