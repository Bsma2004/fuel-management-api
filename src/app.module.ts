import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EntidadReguladoraModule } from './entidad-reguladora/entidad-reguladora.module';
import { DistribuidorModule } from './distribuidor/distribuidor.module';
import { EstacionServicioModule } from './estacion-servicio/estacion-servicio.module';
import { UsuarioCompradorModule } from './usuario-comprador/usuario-comprador.module';
import { SolicitudAbastecimientoModule } from './solicitud-abastecimiento/solicitud-abastecimiento.module';
import { VentaCombustibleModule } from './venta-combustible/venta-combustible.module';
import { ProcedimientosModule } from './procedimientos/procedimientos.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT, 10) || 5432,
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || '1234',
      database: process.env.DB_NAME || 'fueldb',
      autoLoadEntities: true,
      synchronize: true, // Sólo para desarrollo
    }),
    EntidadReguladoraModule,
    DistribuidorModule,
    EstacionServicioModule,
    UsuarioCompradorModule,
    SolicitudAbastecimientoModule,
    VentaCombustibleModule,
    ProcedimientosModule,
  ],
})
export class AppModule { }
