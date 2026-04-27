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
exports.VentaCombustibleService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const venta_combustible_entity_1 = require("./venta-combustible.entity");
let VentaCombustibleService = class VentaCombustibleService {
    constructor(ventaRepository) {
        this.ventaRepository = ventaRepository;
    }
    async create(createDto) {
        const venta = this.ventaRepository.create({
            ...createDto,
            estacion: { id: createDto.estacionId },
            comprador: { id: createDto.compradorId },
        });
        return this.ventaRepository.save(venta);
    }
    findAll() {
        return this.ventaRepository.find({ relations: ['estacion', 'comprador'] });
    }
    async findOne(id) {
        const venta = await this.ventaRepository.findOne({ where: { id }, relations: ['estacion', 'comprador'] });
        if (!venta)
            throw new common_1.NotFoundException('Venta no encontrada');
        return venta;
    }
    async update(id, updateDto) {
        const venta = await this.findOne(id);
        if (updateDto.estacionId)
            venta.estacion = { id: updateDto.estacionId };
        if (updateDto.compradorId)
            venta.comprador = { id: updateDto.compradorId };
        Object.assign(venta, updateDto);
        return this.ventaRepository.save(venta);
    }
    async remove(id) {
        const venta = await this.findOne(id);
        return this.ventaRepository.remove(venta);
    }
};
exports.VentaCombustibleService = VentaCombustibleService;
exports.VentaCombustibleService = VentaCombustibleService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(venta_combustible_entity_1.VentaCombustible)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], VentaCombustibleService);
//# sourceMappingURL=venta-combustible.service.js.map