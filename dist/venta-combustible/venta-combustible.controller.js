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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VentaCombustibleController = void 0;
const common_1 = require("@nestjs/common");
const venta_combustible_service_1 = require("./venta-combustible.service");
const venta_combustible_dto_1 = require("./venta-combustible.dto");
let VentaCombustibleController = class VentaCombustibleController {
    constructor(ventaService) {
        this.ventaService = ventaService;
    }
    create(createDto) {
        return this.ventaService.create(createDto);
    }
    findAll() {
        return this.ventaService.findAll();
    }
    findOne(id) {
        return this.ventaService.findOne(id);
    }
    update(id, updateDto) {
        return this.ventaService.update(id, updateDto);
    }
    remove(id) {
        return this.ventaService.remove(id);
    }
};
exports.VentaCombustibleController = VentaCombustibleController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [venta_combustible_dto_1.CreateVentaCombustibleDto]),
    __metadata("design:returntype", void 0)
], VentaCombustibleController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VentaCombustibleController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], VentaCombustibleController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, venta_combustible_dto_1.UpdateVentaCombustibleDto]),
    __metadata("design:returntype", void 0)
], VentaCombustibleController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], VentaCombustibleController.prototype, "remove", null);
exports.VentaCombustibleController = VentaCombustibleController = __decorate([
    (0, common_1.Controller)('ventas-combustible'),
    __metadata("design:paramtypes", [venta_combustible_service_1.VentaCombustibleService])
], VentaCombustibleController);
//# sourceMappingURL=venta-combustible.controller.js.map