import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { EntidadReguladoraService } from '../entidad-reguladora/entidad-reguladora.service';
import { DistribuidorService } from '../distribuidor/distribuidor.service';
import { EstacionServicioService } from '../estacion-servicio/estacion-servicio.service';
import { UsuarioCompradorService } from '../usuario-comprador/usuario-comprador.service';
import { SolicitudAbastecimientoService } from '../solicitud-abastecimiento/solicitud-abastecimiento.service';
import { VentaCombustibleService } from '../venta-combustible/venta-combustible.service';
import {
  AplicarDecretoDto,
  AbastecerDto,
  AsignarPrecioDto,
  VenderDto,
  AplicarSubsidioDto,
} from './procedimientos.dto';

@Injectable()
export class ProcedimientosService {
  constructor(
    private readonly entidadReguladoraService: EntidadReguladoraService,
    private readonly distribuidorService: DistribuidorService,
    private readonly estacionService: EstacionServicioService,
    private readonly compradorService: UsuarioCompradorService,
    private readonly solicitudService: SolicitudAbastecimientoService,
    private readonly ventaService: VentaCombustibleService,
  ) {}

  async aplicarDecreto(dto: AplicarDecretoDto) {
    const entidad = await this.entidadReguladoraService.findOne(dto.entidadId);
    entidad.valorDecretoCombustible = dto.nuevoPrecio;
    return this.entidadReguladoraService.update(entidad.id, entidad);
  }

  async abastecer(dto: AbastecerDto) {
    const solicitud = await this.solicitudService.findOne(dto.solicitudId);
    if (solicitud.estado === 'aprobada') {
      throw new BadRequestException('La solicitud ya fue aprobada');
    }
    
    const distribuidor = solicitud.distribuidor;
    const estacion = solicitud.estacion;
    const cantidad = Number(solicitud.cantidadSolicitada);

    if (Number(distribuidor.capacidadTanques) < cantidad) {
      throw new BadRequestException('El distribuidor no tiene suficiente capacidad');
    }

    // Actualizar inventario de la estación
    estacion.inventarioActual = Number(estacion.inventarioActual) + cantidad;
    await this.estacionService.update(estacion.id, estacion);

    // Reducir capacidad del distribuidor
    distribuidor.capacidadTanques = Number(distribuidor.capacidadTanques) - cantidad;
    await this.distribuidorService.update(distribuidor.id, distribuidor);

    // Marcar solicitud como aprobada
    solicitud.estado = 'aprobada';
    return this.solicitudService.update(solicitud.id, solicitud);
  }

  async asignarPrecio(dto: AsignarPrecioDto) {
    const estacion = await this.estacionService.findOne(dto.estacionId);
    estacion.precioVenta = dto.precio;
    return this.estacionService.update(estacion.id, estacion);
  }

  async vender(dto: VenderDto) {
    const estacion = await this.estacionService.findOne(dto.estacionId);
    const comprador = await this.compradorService.findOne(dto.compradorId);

    if (Number(estacion.inventarioActual) < dto.litros) {
      throw new BadRequestException('Inventario insuficiente en la estación');
    }

    let precioUnitario = Number(estacion.precioVenta);
    let subsidioAplicado = false;

    if (comprador.aplicaSubsidio) {
      // Obtener entidad reguladora para el decreto (asumiendo que existe al menos una)
      const entidades = await this.entidadReguladoraService.findAll();
      if (entidades.length > 0) {
        const valorDecreto = Number(entidades[0].valorDecretoCombustible);
        precioUnitario = precioUnitario - valorDecreto;
        if (precioUnitario < 0) precioUnitario = 0; // Evitar precios negativos
        subsidioAplicado = true;
      }
    }

    const total = precioUnitario * dto.litros;

    // Descontar inventario
    estacion.inventarioActual = Number(estacion.inventarioActual) - dto.litros;
    await this.estacionService.update(estacion.id, estacion);

    // Registrar venta
    return this.ventaService.create({
      estacionId: estacion.id,
      compradorId: comprador.id,
      litros: dto.litros,
      precioUnitario,
      total,
      subsidioAplicado,
    });
  }

  async aplicarSubsidio(dto: AplicarSubsidioDto) {
    const comprador = await this.compradorService.findOne(dto.compradorId);
    comprador.aplicaSubsidio = true;
    return this.compradorService.update(comprador.id, comprador);
  }

  async obtenerEstadisticas() {
    const ventas = await this.ventaService.findAll();
    const estaciones = await this.estacionService.findAll();

    const totalVentas = ventas.length;
    const ingresosTotales = ventas.reduce((sum, v) => sum + Number(v.total), 0);
    const litrosVendidos = ventas.reduce((sum, v) => sum + Number(v.litros), 0);
    const inventarioGlobal = estaciones.reduce((sum, e) => sum + Number(e.inventarioActual), 0);

    return {
      totalVentas,
      ingresosTotales,
      litrosVendidos,
      inventarioGlobal,
    };
  }
}
