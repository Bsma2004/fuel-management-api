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
exports.SolicitudAbastecimientoController = void 0;
const common_1 = require("@nestjs/common");
const solicitud_abastecimiento_service_1 = require("./solicitud-abastecimiento.service");
const solicitud_abastecimiento_dto_1 = require("./solicitud-abastecimiento.dto");
let SolicitudAbastecimientoController = class SolicitudAbastecimientoController {
    constructor(solicitudService) {
        this.solicitudService = solicitudService;
    }
    create(createDto) {
        return this.solicitudService.create(createDto);
    }
    findAll() {
        return this.solicitudService.findAll();
    }
    findOne(id) {
        return this.solicitudService.findOne(id);
    }
    update(id, updateDto) {
        return this.solicitudService.update(id, updateDto);
    }
    remove(id) {
        return this.solicitudService.remove(id);
    }
};
exports.SolicitudAbastecimientoController = SolicitudAbastecimientoController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [solicitud_abastecimiento_dto_1.CreateSolicitudAbastecimientoDto]),
    __metadata("design:returntype", void 0)
], SolicitudAbastecimientoController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SolicitudAbastecimientoController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SolicitudAbastecimientoController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, solicitud_abastecimiento_dto_1.UpdateSolicitudAbastecimientoDto]),
    __metadata("design:returntype", void 0)
], SolicitudAbastecimientoController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SolicitudAbastecimientoController.prototype, "remove", null);
exports.SolicitudAbastecimientoController = SolicitudAbastecimientoController = __decorate([
    (0, common_1.Controller)('solicitudes-abastecimiento'),
    __metadata("design:paramtypes", [solicitud_abastecimiento_service_1.SolicitudAbastecimientoService])
], SolicitudAbastecimientoController);
//# sourceMappingURL=solicitud-abastecimiento.controller.js.map