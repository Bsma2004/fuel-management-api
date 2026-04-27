"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstacionServicioModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const estacion_servicio_service_1 = require("./estacion-servicio.service");
const estacion_servicio_controller_1 = require("./estacion-servicio.controller");
const estacion_servicio_entity_1 = require("./estacion-servicio.entity");
let EstacionServicioModule = class EstacionServicioModule {
};
exports.EstacionServicioModule = EstacionServicioModule;
exports.EstacionServicioModule = EstacionServicioModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([estacion_servicio_entity_1.EstacionServicio])],
        controllers: [estacion_servicio_controller_1.EstacionServicioController],
        providers: [estacion_servicio_service_1.EstacionServicioService],
        exports: [estacion_servicio_service_1.EstacionServicioService, typeorm_1.TypeOrmModule],
    })
], EstacionServicioModule);
//# sourceMappingURL=estacion-servicio.module.js.map