import { Module } from '@nestjs/common';
import { ProcedimientosService } from './procedimientos.service';
import { ProcedimientosController } from './procedimientos.controller';
import { EntidadReguladoraModule } from '../entidad-reguladora/entidad-reguladora.module';
import { DistribuidorModule } from '../distribuidor/distribuidor.module';
import { EstacionServicioModule } from '../estacion-servicio/estacion-servicio.module';
import { UsuarioCompradorModule } from '../usuario-comprador/usuario-comprador.module';
import { SolicitudAbastecimientoModule } from '../solicitud-abastecimiento/solicitud-abastecimiento.module';
import { VentaCombustibleModule } from '../venta-combustible/venta-combustible.module';

@Module({
  imports: [
    EntidadReguladoraModule,
    DistribuidorModule,
    EstacionServicioModule,
    UsuarioCompradorModule,
    SolicitudAbastecimientoModule,
    VentaCombustibleModule,
  ],
  controllers: [ProcedimientosController],
  providers: [ProcedimientosService],
})
export class ProcedimientosModule {}
