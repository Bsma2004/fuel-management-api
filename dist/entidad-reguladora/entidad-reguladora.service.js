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
exports.EntidadReguladoraService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entidad_reguladora_entity_1 = require("./entidad-reguladora.entity");
let EntidadReguladoraService = class EntidadReguladoraService {
    constructor(entidadReguladoraRepository) {
        this.entidadReguladoraRepository = entidadReguladoraRepository;
    }
    create(createDto) {
        const entidad = this.entidadReguladoraRepository.create(createDto);
        return this.entidadReguladoraRepository.save(entidad);
    }
    findAll() {
        return this.entidadReguladoraRepository.find();
    }
    async findOne(id) {
        const entidad = await this.entidadReguladoraRepository.findOneBy({ id });
        if (!entidad)
            throw new common_1.NotFoundException('Entidad no encontrada');
        return entidad;
    }
    async update(id, updateDto) {
        const entidad = await this.findOne(id);
        Object.assign(entidad, updateDto);
        return this.entidadReguladoraRepository.save(entidad);
    }
    async remove(id) {
        const entidad = await this.findOne(id);
        return this.entidadReguladoraRepository.remove(entidad);
    }
};
exports.EntidadReguladoraService = EntidadReguladoraService;
exports.EntidadReguladoraService = EntidadReguladoraService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entidad_reguladora_entity_1.EntidadReguladora)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EntidadReguladoraService);
//# sourceMappingURL=entidad-reguladora.service.js.map