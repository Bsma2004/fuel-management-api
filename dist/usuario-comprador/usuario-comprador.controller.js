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
exports.UsuarioCompradorController = void 0;
const common_1 = require("@nestjs/common");
const usuario_comprador_service_1 = require("./usuario-comprador.service");
const usuario_comprador_dto_1 = require("./usuario-comprador.dto");
let UsuarioCompradorController = class UsuarioCompradorController {
    constructor(usuarioCompradorService) {
        this.usuarioCompradorService = usuarioCompradorService;
    }
    create(createDto) {
        return this.usuarioCompradorService.create(createDto);
    }
    findAll() {
        return this.usuarioCompradorService.findAll();
    }
    findOne(id) {
        return this.usuarioCompradorService.findOne(id);
    }
    update(id, updateDto) {
        return this.usuarioCompradorService.update(id, updateDto);
    }
    remove(id) {
        return this.usuarioCompradorService.remove(id);
    }
};
exports.UsuarioCompradorController = UsuarioCompradorController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [usuario_comprador_dto_1.CreateUsuarioCompradorDto]),
    __metadata("design:returntype", void 0)
], UsuarioCompradorController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UsuarioCompradorController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UsuarioCompradorController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, usuario_comprador_dto_1.UpdateUsuarioCompradorDto]),
    __metadata("design:returntype", void 0)
], UsuarioCompradorController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UsuarioCompradorController.prototype, "remove", null);
exports.UsuarioCompradorController = UsuarioCompradorController = __decorate([
    (0, common_1.Controller)('usuarios-compradores'),
    __metadata("design:paramtypes", [usuario_comprador_service_1.UsuarioCompradorService])
], UsuarioCompradorController);
//# sourceMappingURL=usuario-comprador.controller.js.map