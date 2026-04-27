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
exports.Distribuidor = void 0;
const typeorm_1 = require("typeorm");
const estacion_servicio_entity_1 = require("../estacion-servicio/estacion-servicio.entity");
const solicitud_abastecimiento_entity_1 = require("../solicitud-abastecimiento/solicitud-abastecimiento.entity");
let Distribuidor = class Distribuidor {
};
exports.Distribuidor = Distribuidor;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Distribuidor.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Distribuidor.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Distribuidor.prototype, "nit", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Distribuidor.prototype, "ciudad", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], Distribuidor.prototype, "capacidadTanques", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], Distribuidor.prototype, "activo", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Distribuidor.prototype, "creadoEn", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => estacion_servicio_entity_1.EstacionServicio, estacion => estacion.distribuidor),
    __metadata("design:type", Array)
], Distribuidor.prototype, "estacionesServicio", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => solicitud_abastecimiento_entity_1.SolicitudAbastecimiento, solicitud => solicitud.distribuidor),
    __metadata("design:type", Array)
], Distribuidor.prototype, "solicitudesAbastecimiento", void 0);
exports.Distribuidor = Distribuidor = __decorate([
    (0, typeorm_1.Entity)()
], Distribuidor);
//# sourceMappingURL=distribuidor.entity.js.map