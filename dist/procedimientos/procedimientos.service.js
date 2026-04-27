"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProcedimientosService = void 0;
const common_1 = require("@nestjs/common");
const entidad_reguladora_service_1 = require("../entidad-reguladora/entidad-reguladora.service");
const distribuidor_service_1 = require("../distribuidor/distribuidor.service");
const estacion_servicio_service_1 = require("../estacion-servicio/estacion-servicio.service");
const usuario_comprador_service_1 = require("../usuario-comprador/usuario-comprador.service");
const solicitud_abastecimiento_service_1 = require("../solicitud-abastecimiento/solicitud-abastecimiento.service");
const venta_combustible_service_1 = require("../venta-combustible/venta-combustible.service");
let ProcedimientosService = class ProcedimientosService {
    constructor(entidadReguladoraService, distribuidorService, estacionService, compradorService, solicitudService, ventaService) {
        this.entidadReguladoraService = entidadReguladoraService;
        this.distribuidorService = distribuidorService;
        this.estacionService = estacionService;
        this.compradorService = compradorService;
        this.solicitudService = solicitudService;
        this.ventaService = ventaService;
    }
    async aplicarDecreto(dto) {
        const entidad = await this.entidadReguladoraService.findOne(dto.entidadId);
        entidad.valorDecretoCombustible = dto.nuevoPrecio;
        return this.entidadReguladoraService.update(entidad.id, entidad);
    }
    async abastecer(dto) {
        const solicitud = await this.solicitudService.findOne(dto.solicitudId);
        if (solicitud.estado === 'aprobada') {
            throw new common_1.BadRequestException('La solicitud ya fue aprobada');
        }
        const distribuidor = solicitud.distribuidor;
        const estacion = solicitud.estacion;
        const cantidad = Number(solicitud.cantidadSolicitada);
        if (Number(distribuidor.capacidadTanques) < cantidad) {
            throw new common_1.BadRequestException('El distribuidor no tiene suficiente capacidad');
        }
        estacion.inventarioActual = Number(estacion.inventarioActual) + cantidad;
        await this.estacionService.update(estacion.id, estacion);
        distribuidor.capacidadTanques = Number(distribuidor.capacidadTanques) - cantidad;
        await this.distribuidorService.update(distribuidor.id, distribuidor);
        solicitud.estado = 'aprobada';
        return this.solicitudService.update(solicitud.id, solicitud);
    }
    async asignarPrecio(dto) {
        const estacion = await this.estacionService.findOne(dto.estacionId);
        estacion.precioVenta = dto.precio;
        return this.estacionService.update(estacion.id, estacion);
    }
    async vender(dto) {
        const estacion = await this.estacionService.findOne(dto.estacionId);
        const comprador = await this.compradorService.findOne(dto.compradorId);
        if (Number(estacion.inventarioActual) < dto.litros) {
            throw new common_1.BadRequestException('Inventario insuficiente en la estación');
        }
        let precioUnitario = Number(estacion.precioVenta);
        let subsidioAplicado = false;
        if (comprador.aplicaSubsidio) {
            const entidades = await this.entidadReguladoraService.findAll();
            if (entidades.length > 0) {
                const valorDecreto = Number(entidades[0].valorDecretoCombustible);
                precioUnitario = precioUnitario - valorDecreto;
                if (precioUnitario < 0)
                    precioUnitario = 0;
                subsidioAplicado = true;
            }
        }
        const total = precioUnitario * dto.litros;
        estacion.inventarioActual = Number(estacion.inventarioActual) - dto.litros;
        await this.estacionService.update(estacion.id, estacion);
        return this.ventaService.create({
            estacionId: estacion.id,
            compradorId: comprador.id,
            litros: dto.litros,
            precioUnitario,
            total,
            subsidioAplicado,
        });
    }
    async aplicarSubsidio(dto) {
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
};
exports.ProcedimientosService = ProcedimientosService;
exports.ProcedimientosService = ProcedimientosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [entidad_reguladora_service_1.EntidadReguladoraService,
        distribuidor_service_1.DistribuidorService,
        estacion_servicio_service_1.EstacionServicioService,
        usuario_comprador_service_1.UsuarioCompradorService,
        solicitud_abastecimiento_service_1.SolicitudAbastecimientoService,
        venta_combustible_service_1.VentaCombustibleService])
], ProcedimientosService);
//# sourceMappingURL=procedimientos.service.js.map