"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntidadReguladoraModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const entidad_reguladora_service_1 = require("./entidad-reguladora.service");
const entidad_reguladora_controller_1 = require("./entidad-reguladora.controller");
const entidad_reguladora_entity_1 = require("./entidad-reguladora.entity");
let EntidadReguladoraModule = class EntidadReguladoraModule {
};
exports.EntidadReguladoraModule = EntidadReguladoraModule;
exports.EntidadReguladoraModule = EntidadReguladoraModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([entidad_reguladora_entity_1.EntidadReguladora])],
        controllers: [entidad_reguladora_controller_1.EntidadReguladoraController],
        providers: [entidad_reguladora_service_1.EntidadReguladoraService],
        exports: [entidad_reguladora_service_1.EntidadReguladoraService, typeorm_1.TypeOrmModule],
    })
], EntidadReguladoraModule);
//# sourceMappingURL=entidad-reguladora.module.js.map