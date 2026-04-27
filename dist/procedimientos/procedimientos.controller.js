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
exports.ProcedimientosController = void 0;
const common_1 = require("@nestjs/common");
const procedimientos_service_1 = require("./procedimientos.service");
const procedimientos_dto_1 = require("./procedimientos.dto");
let ProcedimientosController = class ProcedimientosController {
    constructor(procedimientosService) {
        this.procedimientosService = procedimientosService;
    }
    aplicarDecreto(dto) {
        return this.procedimientosService.aplicarDecreto(dto);
    }
    abastecer(dto) {
        return this.procedimientosService.abastecer(dto);
    }
    asignarPrecio(dto) {
        return this.procedimientosService.asignarPrecio(dto);
    }
    vender(dto) {
        return this.procedimientosService.vender(dto);
    }
    aplicarSubsidio(dto) {
        return this.procedimientosService.aplicarSubsidio(dto);
    }
    obtenerEstadisticas() {
        return this.procedimientosService.obtenerEstadisticas();
    }
};
exports.ProcedimientosController = ProcedimientosController;
__decorate([
    (0, common_1.Post)('aplicar-decreto'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [procedimientos_dto_1.AplicarDecretoDto]),
    __metadata("design:returntype", void 0)
], ProcedimientosController.prototype, "aplicarDecreto", null);
__decorate([
    (0, common_1.Post)('abastecer'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [procedimientos_dto_1.AbastecerDto]),
    __metadata("design:returntype", void 0)
], ProcedimientosController.prototype, "abastecer", null);
__decorate([
    (0, common_1.Post)('asignar-precio'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [procedimientos_dto_1.AsignarPrecioDto]),
    __metadata("design:returntype", void 0)
], ProcedimientosController.prototype, "asignarPrecio", null);
__decorate([
    (0, common_1.Post)('vender'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [procedimientos_dto_1.VenderDto]),
    __metadata("design:returntype", void 0)
], ProcedimientosController.prototype, "vender", null);
__decorate([
    (0, common_1.Post)('aplicar-subsidio'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [procedimientos_dto_1.AplicarSubsidioDto]),
    __metadata("design:returntype", void 0)
], ProcedimientosController.prototype, "aplicarSubsidio", null);
__decorate([
    (0, common_1.Get)('estadisticas'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProcedimientosController.prototype, "obtenerEstadisticas", null);
exports.ProcedimientosController = ProcedimientosController = __decorate([
    (0, common_1.Controller)('procedimientos'),
    __metadata("design:paramtypes", [procedimientos_service_1.ProcedimientosService])
], ProcedimientosController);
//# sourceMappingURL=procedimientos.controller.js.map