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
exports.EstacionServicio = void 0;
const typeorm_1 = require("typeorm");
const distribuidor_entity_1 = require("../distribuidor/distribuidor.entity");
const solicitud_abastecimiento_entity_1 = require("../solicitud-abastecimiento/solicitud-abastecimiento.entity");
const venta_combustible_entity_1 = require("../venta-combustible/venta-combustible.entity");
let EstacionServicio = class EstacionServicio {
};
exports.EstacionServicio = EstacionServicio;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], EstacionServicio.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], EstacionServicio.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], EstacionServicio.prototype, "direccion", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], EstacionServicio.prototype, "ciudad", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], EstacionServicio.prototype, "inventarioActual", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], EstacionServicio.prototype, "precioVenta", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], EstacionServicio.prototype, "creadoEn", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => distribuidor_entity_1.Distribuidor, distribuidor => distribuidor.estacionesServicio),
    (0, typeorm_1.JoinColumn)({ name: 'distribuidorId' }),
    __metadata("design:type", distribuidor_entity_1.Distribuidor)
], EstacionServicio.prototype, "distribuidor", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => solicitud_abastecimiento_entity_1.SolicitudAbastecimiento, solicitud => solicitud.estacion),
    __metadata("design:type", Array)
], EstacionServicio.prototype, "solicitudesAbastecimiento", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => venta_combustible_entity_1.VentaCombustible, venta => venta.estacion),
    __metadata("design:type", Array)
], EstacionServicio.prototype, "ventas", void 0);
exports.EstacionServicio = EstacionServicio = __decorate([
    (0, typeorm_1.Entity)()
], EstacionServicio);
//# sourceMappingURL=estacion-servicio.entity.js.map