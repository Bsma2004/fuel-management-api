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
exports.DistribuidorController = void 0;
const common_1 = require("@nestjs/common");
const distribuidor_service_1 = require("./distribuidor.service");
const distribuidor_dto_1 = require("./distribuidor.dto");
let DistribuidorController = class DistribuidorController {
    constructor(distribuidorService) {
        this.distribuidorService = distribuidorService;
    }
    create(createDto) {
        return this.distribuidorService.create(createDto);
    }
    findAll() {
        return this.distribuidorService.findAll();
    }
    findOne(id) {
        return this.distribuidorService.findOne(id);
    }
    update(id, updateDto) {
        return this.distribuidorService.update(id, updateDto);
    }
    remove(id) {
        return this.distribuidorService.remove(id);
    }
};
exports.DistribuidorController = DistribuidorController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [distribuidor_dto_1.CreateDistribuidorDto]),
    __metadata("design:returntype", void 0)
], DistribuidorController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DistribuidorController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], DistribuidorController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, distribuidor_dto_1.UpdateDistribuidorDto]),
    __metadata("design:returntype", void 0)
], DistribuidorController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], DistribuidorController.prototype, "remove", null);
exports.DistribuidorController = DistribuidorController = __decorate([
    (0, common_1.Controller)('distribuidores'),
    __metadata("design:paramtypes", [distribuidor_service_1.DistribuidorService])
], DistribuidorController);
//# sourceMappingURL=distribuidor.controller.js.map