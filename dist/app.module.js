"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const entidad_reguladora_module_1 = require("./entidad-reguladora/entidad-reguladora.module");
const distribuidor_module_1 = require("./distribuidor/distribuidor.module");
const estacion_servicio_module_1 = require("./estacion-servicio/estacion-servicio.module");
const usuario_comprador_module_1 = require("./usuario-comprador/usuario-comprador.module");
const solicitud_abastecimiento_module_1 = require("./solicitud-abastecimiento/solicitud-abastecimiento.module");
const venta_combustible_module_1 = require("./venta-combustible/venta-combustible.module");
const procedimientos_module_1 = require("./procedimientos/procedimientos.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: process.env.DB_HOST || 'localhost',
                port: parseInt(process.env.DB_PORT, 10) || 5432,
                username: process.env.DB_USER || 'postgres',
                password: process.env.DB_PASS || '1234',
                database: process.env.DB_NAME || 'fueldb',
                autoLoadEntities: true,
                synchronize: true,
            }),
            entidad_reguladora_module_1.EntidadReguladoraModule,
            distribuidor_module_1.DistribuidorModule,
            estacion_servicio_module_1.EstacionServicioModule,
            usuario_comprador_module_1.UsuarioCompradorModule,
            solicitud_abastecimiento_module_1.SolicitudAbastecimientoModule,
            venta_combustible_module_1.VentaCombustibleModule,
            procedimientos_module_1.ProcedimientosModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map