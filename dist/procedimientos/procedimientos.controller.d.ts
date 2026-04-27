import { ProcedimientosService } from './procedimientos.service';
import { AplicarDecretoDto, AbastecerDto, AsignarPrecioDto, VenderDto, AplicarSubsidioDto } from './procedimientos.dto';
export declare class ProcedimientosController {
    private readonly procedimientosService;
    constructor(procedimientosService: ProcedimientosService);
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
