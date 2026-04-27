"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioCompradorModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const usuario_comprador_service_1 = require("./usuario-comprador.service");
const usuario_comprador_controller_1 = require("./usuario-comprador.controller");
const usuario_comprador_entity_1 = require("./usuario-comprador.entity");
let UsuarioCompradorModule = class UsuarioCompradorModule {
};
exports.UsuarioCompradorModule = UsuarioCompradorModule;
exports.UsuarioCompradorModule = UsuarioCompradorModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([usuario_comprador_entity_1.UsuarioComprador])],
        controllers: [usuario_comprador_controller_1.UsuarioCompradorController],
        providers: [usuario_comprador_service_1.UsuarioCompradorService],
        exports: [usuario_comprador_service_1.UsuarioCompradorService, typeorm_1.TypeOrmModule],
    })
], UsuarioCompradorModule);
//# sourceMappingURL=usuario-comprador.module.js.map