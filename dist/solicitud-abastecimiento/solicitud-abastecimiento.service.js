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
exports.SolicitudAbastecimientoService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const solicitud_abastecimiento_entity_1 = require("./solicitud-abastecimiento.entity");
let SolicitudAbastecimientoService = class SolicitudAbastecimientoService {
    constructor(solicitudRepository) {
        this.solicitudRepository = solicitudRepository;
    }
    async create(createDto) {
        const solicitud = this.solicitudRepository.create({
            ...createDto,
            distribuidor: { id: createDto.distribuidorId },
            estacion: { id: createDto.estacionId },
        });
        return this.solicitudRepository.save(solicitud);
    }
    findAll() {
        return this.solicitudRepository.find({ relations: ['distribuidor', 'estacion'] });
    }
    async findOne(id) {
        const solicitud = await this.solicitudRepository.findOne({ where: { id }, relations: ['distribuidor', 'estacion'] });
        if (!solicitud)
            throw new common_1.NotFoundException('Solicitud no encontrada');
        return solicitud;
    }
    async update(id, updateDto) {
        const solicitud = await this.findOne(id);
        if (updateDto.distribuidorId)
            solicitud.distribuidor = { id: updateDto.distribuidorId };
        if (updateDto.estacionId)
            solicitud.estacion = { id: updateDto.estacionId };
        Object.assign(solicitud, updateDto);
        return this.solicitudRepository.save(solicitud);
    }
    async remove(id) {
        const solicitud = await this.findOne(id);
        return this.solicitudRepository.remove(solicitud);
    }
};
exports.SolicitudAbastecimientoService = SolicitudAbastecimientoService;
exports.SolicitudAbastecimientoService = SolicitudAbastecimientoService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(solicitud_abastecimiento_entity_1.SolicitudAbastecimiento)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SolicitudAbastecimientoService);
//# sourceMappingURL=solicitud-abastecimiento.service.js.map