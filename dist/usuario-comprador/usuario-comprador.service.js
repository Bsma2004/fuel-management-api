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
exports.UsuarioCompradorService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const usuario_comprador_entity_1 = require("./usuario-comprador.entity");
let UsuarioCompradorService = class UsuarioCompradorService {
    constructor(usuarioCompradorRepository) {
        this.usuarioCompradorRepository = usuarioCompradorRepository;
    }
    create(createDto) {
        const usuario = this.usuarioCompradorRepository.create(createDto);
        return this.usuarioCompradorRepository.save(usuario);
    }
    findAll() {
        return this.usuarioCompradorRepository.find();
    }
    async findOne(id) {
        const usuario = await this.usuarioCompradorRepository.findOneBy({ id });
        if (!usuario)
            throw new common_1.NotFoundException('UsuarioComprador no encontrado');
        return usuario;
    }
    async update(id, updateDto) {
        const usuario = await this.findOne(id);
        Object.assign(usuario, updateDto);
        return this.usuarioCompradorRepository.save(usuario);
    }
    async remove(id) {
        const usuario = await this.findOne(id);
        return this.usuarioCompradorRepository.remove(usuario);
    }
};
exports.UsuarioCompradorService = UsuarioCompradorService;
exports.UsuarioCompradorService = UsuarioCompradorService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(usuario_comprador_entity_1.UsuarioComprador)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsuarioCompradorService);
//# sourceMappingURL=usuario-comprador.service.js.map