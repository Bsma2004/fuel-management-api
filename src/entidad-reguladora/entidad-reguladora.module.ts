import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EntidadReguladoraService } from './entidad-reguladora.service';
import { EntidadReguladoraController } from './entidad-reguladora.controller';
import { EntidadReguladora } from './entidad-reguladora.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EntidadReguladora])],
  controllers: [EntidadReguladoraController],
  providers: [EntidadReguladoraService],
  exports: [EntidadReguladoraService, TypeOrmModule],
})
export class EntidadReguladoraModule {}
