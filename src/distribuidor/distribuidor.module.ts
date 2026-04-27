import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DistribuidorService } from './distribuidor.service';
import { DistribuidorController } from './distribuidor.controller';
import { Distribuidor } from './distribuidor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Distribuidor])],
  controllers: [DistribuidorController],
  providers: [DistribuidorService],
  exports: [DistribuidorService, TypeOrmModule],
})
export class DistribuidorModule {}
