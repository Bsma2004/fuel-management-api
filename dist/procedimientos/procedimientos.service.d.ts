import { EntidadReguladoraService } from '../entidad-reguladora/entidad-reguladora.service';
import { DistribuidorService } from '../distribuidor/distribuidor.service';
import { EstacionServicioService } from '../estacion-servicio/estacion-servicio.service';
import { UsuarioCompradorService } from '../usuario-comprador/usuario-comprador.service';
import { SolicitudAbastecimientoService } from '../solicitud-abastecimiento/solicitud-abastecimiento.service';
import { VentaCombustibleService } from '../venta-combustible/venta-combustible.service';
import { AplicarDecretoDto, AbastecerDto, AsignarPrecioDto, VenderDto, AplicarSubsidioDto } from './procedimientos.dto';
export declare class ProcedimientosService {
    private readonly entidadReguladoraService;
    private readonly distribuidorService;
    private readonly estacionService;
    private readonly compradorService;
    private readonly solicitudService;
    private readonly ventaService;
    constructor(entidadReguladoraService: EntidadReguladoraService, distribuidorService: DistribuidorService, estacionService: EstacionServicioService, compradorService: UsuarioCompradorService, solicitudService: SolicitudAbastecimientoService, ventaService: VentaCombustibleService);
    aplicarDecreto(dto: AplicarDecretoDto): Promise<import("../entidad-reguladora/entidad-reguladora.entity").EntidadReguladora>;
    abastecer(dto: AbastecerDto): Promise<import("../solicitud-abastecimiento/solicitud-abastecimiento.entity").SolicitudAbastecimiento>;
    asignarPrecio(dto: AsignarPrecioDto): Promise<import("../estacion-servicio/estacion-servicio.entity").EstacionServicio>;
    vender(dto: VenderDto): Promise<import("../venta-combustible/venta-combustible.entity").VentaCombustible>;
    aplicarSubsidio(dto: AplicarSubsidioDto): Promise<import("../usuario-comprador/usuario-comprador.entity").UsuarioComprador>;
    obtenerEstadisticas(): Promise<{
        totalVentas: number;
        ingresosTotales: number;
        litrosVendidos: number;
        inventarioGlobal: number;
    }>;
}
