import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VentaCombustibleService } from './venta-combustible.service';
import { VentaCombustibleController } from './venta-combustible.controller';
import { VentaCombustible } from './venta-combustible.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VentaCombustible])],
  controllers: [VentaCombustibleController],
  providers: [VentaCombustibleService],
  exports: [VentaCombustibleService, TypeOrmModule],
})
export class VentaCombustibleModule {}
