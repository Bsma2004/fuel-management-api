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
exports.EstacionServicioController = void 0;
const common_1 = require("@nestjs/common");
const estacion_servicio_service_1 = require("./estacion-servicio.service");
const estacion_servicio_dto_1 = require("./estacion-servicio.dto");
let EstacionServicioController = class EstacionServicioController {
    constructor(estacionServicioService) {
        this.estacionServicioService = estacionServicioService;
    }
    create(createDto) {
        return this.estacionServicioService.create(createDto);
    }
    findAll() {
        return this.estacionServicioService.findAll();
    }
    findOne(id) {
        return this.estacionServicioService.findOne(id);
    }
    update(id, updateDto) {
        return this.estacionServicioService.update(id, updateDto);
    }
    remove(id) {
        return this.estacionServicioService.remove(id);
    }
};
exports.EstacionServicioController = EstacionServicioController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [estacion_servicio_dto_1.CreateEstacionServicioDto]),
    __metadata("design:returntype", void 0)
], EstacionServicioController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EstacionServicioController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], EstacionServicioController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, estacion_servicio_dto_1.UpdateEstacionServicioDto]),
    __metadata("design:returntype", void 0)
], EstacionServicioController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], EstacionServicioController.prototype, "remove", null);
exports.EstacionServicioController = EstacionServicioController = __decorate([
    (0, common_1.Controller)('estaciones-servicio'),
    __metadata("design:paramtypes", [estacion_servicio_service_1.EstacionServicioService])
], EstacionServicioController);
//# sourceMappingURL=estacion-servicio.controller.js.map