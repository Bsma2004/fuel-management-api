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
exports.VentaCombustible = void 0;
const typeorm_1 = require("typeorm");
const estacion_servicio_entity_1 = require("../estacion-servicio/estacion-servicio.entity");
const usuario_comprador_entity_1 = require("../usuario-comprador/usuario-comprador.entity");
let VentaCombustible = class VentaCombustible {
};
exports.VentaCombustible = VentaCombustible;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], VentaCombustible.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => estacion_servicio_entity_1.EstacionServicio, estacion => estacion.ventas),
    (0, typeorm_1.JoinColumn)({ name: 'estacionId' }),
    __metadata("design:type", estacion_servicio_entity_1.EstacionServicio)
], VentaCombustible.prototype, "estacion", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => usuario_comprador_entity_1.UsuarioComprador, comprador => comprador.compras),
    (0, typeorm_1.JoinColumn)({ name: 'compradorId' }),
    __metadata("design:type", usuario_comprador_entity_1.UsuarioComprador)
], VentaCombustible.prototype, "comprador", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], VentaCombustible.prototype, "litros", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], VentaCombustible.prototype, "precioUnitario", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], VentaCombustible.prototype, "total", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], VentaCombustible.prototype, "subsidioAplicado", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], VentaCombustible.prototype, "fecha", void 0);
exports.VentaCombustible = VentaCombustible = __decorate([
    (0, typeorm_1.Entity)()
], VentaCombustible);
//# sourceMappingURL=venta-combustible.entity.js.map