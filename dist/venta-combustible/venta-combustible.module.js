"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VentaCombustibleModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const venta_combustible_service_1 = require("./venta-combustible.service");
const venta_combustible_controller_1 = require("./venta-combustible.controller");
const venta_combustible_entity_1 = require("./venta-combustible.entity");
let VentaCombustibleModule = class VentaCombustibleModule {
};
exports.VentaCombustibleModule = VentaCombustibleModule;
exports.VentaCombustibleModule = VentaCombustibleModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([venta_combustible_entity_1.VentaCombustible])],
        controllers: [venta_combustible_controller_1.VentaCombustibleController],
        providers: [venta_combustible_service_1.VentaCombustibleService],
        exports: [venta_combustible_service_1.VentaCombustibleService, typeorm_1.TypeOrmModule],
    })
], VentaCombustibleModule);
//# sourceMappingURL=venta-combustible.module.js.map