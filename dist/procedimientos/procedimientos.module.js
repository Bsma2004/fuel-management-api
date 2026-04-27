"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProcedimientosModule = void 0;
const common_1 = require("@nestjs/common");
const procedimientos_service_1 = require("./procedimientos.service");
const procedimientos_controller_1 = require("./procedimientos.controller");
const entidad_reguladora_module_1 = require("../entidad-reguladora/entidad-reguladora.module");
const distribuidor_module_1 = require("../distribuidor/distribuidor.module");
const estacion_servicio_module_1 = require("../estacion-servicio/estacion-servicio.module");
const usuario_comprador_module_1 = require("../usuario-comprador/usuario-comprador.module");
const solicitud_abastecimiento_module_1 = require("../solicitud-abastecimiento/solicitud-abastecimiento.module");
const venta_combustible_module_1 = require("../venta-combustible/venta-combustible.module");
let ProcedimientosModule = class ProcedimientosModule {
};
exports.ProcedimientosModule = ProcedimientosModule;
exports.ProcedimientosModule = ProcedimientosModule = __decorate([
    (0, common_1.Module)({
        imports: [
            entidad_reguladora_module_1.EntidadReguladoraModule,
            distribuidor_module_1.DistribuidorModule,
            estacion_servicio_module_1.EstacionServicioModule,
            usuario_comprador_module_1.UsuarioCompradorModule,
            solicitud_abastecimiento_module_1.SolicitudAbastecimientoModule,
            venta_combustible_module_1.VentaCombustibleModule,
        ],
        controllers: [procedimientos_controller_1.ProcedimientosController],
        providers: [procedimientos_service_1.ProcedimientosService],
    })
], ProcedimientosModule);
//# sourceMappingURL=procedimientos.module.js.map