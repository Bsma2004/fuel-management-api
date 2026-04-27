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
exports.SolicitudAbastecimiento = void 0;
const typeorm_1 = require("typeorm");
const distribuidor_entity_1 = require("../distribuidor/distribuidor.entity");
const estacion_servicio_entity_1 = require("../estacion-servicio/estacion-servicio.entity");
let SolicitudAbastecimiento = class SolicitudAbastecimiento {
};
exports.SolicitudAbastecimiento = SolicitudAbastecimiento;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], SolicitudAbastecimiento.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => distribuidor_entity_1.Distribuidor, distribuidor => distribuidor.solicitudesAbastecimiento),
    (0, typeorm_1.JoinColumn)({ name: 'distribuidorId' }),
    __metadata("design:type", distribuidor_entity_1.Distribuidor)
], SolicitudAbastecimiento.prototype, "distribuidor", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => estacion_servicio_entity_1.EstacionServicio, estacion => estacion.solicitudesAbastecimiento),
    (0, typeorm_1.JoinColumn)({ name: 'estacionId' }),
    __metadata("design:type", estacion_servicio_entity_1.EstacionServicio)
], SolicitudAbastecimiento.prototype, "estacion", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], SolicitudAbastecimiento.prototype, "cantidadSolicitada", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 'pendiente' }),
    __metadata("design:type", String)
], SolicitudAbastecimiento.prototype, "estado", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], SolicitudAbastecimiento.prototype, "fechaSolicitud", void 0);
exports.SolicitudAbastecimiento = SolicitudAbastecimiento = __decorate([
    (0, typeorm_1.Entity)()
], SolicitudAbastecimiento);
//# sourceMappingURL=solicitud-abastecimiento.entity.js.map