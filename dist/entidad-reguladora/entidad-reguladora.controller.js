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
exports.EntidadReguladoraController = void 0;
const common_1 = require("@nestjs/common");
const entidad_reguladora_service_1 = require("./entidad-reguladora.service");
const entidad_reguladora_dto_1 = require("./entidad-reguladora.dto");
let EntidadReguladoraController = class EntidadReguladoraController {
    constructor(entidadReguladoraService) {
        this.entidadReguladoraService = entidadReguladoraService;
    }
    create(createDto) {
        return this.entidadReguladoraService.create(createDto);
    }
    findAll() {
        return this.entidadReguladoraService.findAll();
    }
    findOne(id) {
        return this.entidadReguladoraService.findOne(id);
    }
    update(id, updateDto) {
        return this.entidadReguladoraService.update(id, updateDto);
    }
    remove(id) {
        return this.entidadReguladoraService.remove(id);
    }
};
exports.EntidadReguladoraController = EntidadReguladoraController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entidad_reguladora_dto_1.CreateEntidadReguladoraDto]),
    __metadata("design:returntype", void 0)
], EntidadReguladoraController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EntidadReguladoraController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], EntidadReguladoraController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, entidad_reguladora_dto_1.UpdateEntidadReguladoraDto]),
    __metadata("design:returntype", void 0)
], EntidadReguladoraController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], EntidadReguladoraController.prototype, "remove", null);
exports.EntidadReguladoraController = EntidadReguladoraController = __decorate([
    (0, common_1.Controller)('entidades-reguladoras'),
    __metadata("design:paramtypes", [entidad_reguladora_service_1.EntidadReguladoraService])
], EntidadReguladoraController);
//# sourceMappingURL=entidad-reguladora.controller.js.map