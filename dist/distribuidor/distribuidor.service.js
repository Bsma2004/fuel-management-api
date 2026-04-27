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
exports.DistribuidorService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const distribuidor_entity_1 = require("./distribuidor.entity");
let DistribuidorService = class DistribuidorService {
    constructor(distribuidorRepository) {
        this.distribuidorRepository = distribuidorRepository;
    }
    create(createDto) {
        const distribuidor = this.distribuidorRepository.create(createDto);
        return this.distribuidorRepository.save(distribuidor);
    }
    findAll() {
        return this.distribuidorRepository.find({ relations: ['estacionesServicio'] });
    }
    async findOne(id) {
        const distribuidor = await this.distribuidorRepository.findOne({ where: { id }, relations: ['estacionesServicio'] });
        if (!distribuidor)
            throw new common_1.NotFoundException('Distribuidor no encontrado');
        return distribuidor;
    }
    async update(id, updateDto) {
        const distribuidor = await this.findOne(id);
        Object.assign(distribuidor, updateDto);
        return this.distribuidorRepository.save(distribuidor);
    }
    async remove(id) {
        const distribuidor = await this.findOne(id);
        return this.distribuidorRepository.remove(distribuidor);
    }
};
exports.DistribuidorService = DistribuidorService;
exports.DistribuidorService = DistribuidorService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(distribuidor_entity_1.Distribuidor)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], DistribuidorService);
//# sourceMappingURL=distribuidor.service.js.map