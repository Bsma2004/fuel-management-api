"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DistribuidorModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const distribuidor_service_1 = require("./distribuidor.service");
const distribuidor_controller_1 = require("./distribuidor.controller");
const distribuidor_entity_1 = require("./distribuidor.entity");
let DistribuidorModule = class DistribuidorModule {
};
exports.DistribuidorModule = DistribuidorModule;
exports.DistribuidorModule = DistribuidorModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([distribuidor_entity_1.Distribuidor])],
        controllers: [distribuidor_controller_1.DistribuidorController],
        providers: [distribuidor_service_1.DistribuidorService],
        exports: [distribuidor_service_1.DistribuidorService, typeorm_1.TypeOrmModule],
    })
], DistribuidorModule);
//# sourceMappingURL=distribuidor.module.js.map