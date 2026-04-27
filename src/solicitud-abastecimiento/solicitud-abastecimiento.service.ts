import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SolicitudAbastecimiento } from './solicitud-abastecimiento.entity';
import { CreateSolicitudAbastecimientoDto, UpdateSolicitudAbastecimientoDto } from './solicitud-abastecimiento.dto';
import { Distribuidor } from '../distribuidor/distribuidor.entity';
import { EstacionServicio } from '../estacion-servicio/estacion-servicio.entity';

@Injectable()
export class SolicitudAbastecimientoService {
  constructor(
    @InjectRepository(SolicitudAbastecimiento)
    private readonly solicitudRepository: Repository<SolicitudAbastecimiento>,
  ) {}

  async create(createDto: CreateSolicitudAbastecimientoDto) {
    const solicitud = this.solicitudRepository.create({
      ...createDto,
      distribuidor: { id: createDto.distribuidorId } as Distribuidor,
      estacion: { id: createDto.estacionId } as EstacionServicio,
    });
    return this.solicitudRepository.save(solicitud);
  }

  findAll() {
    return this.solicitudRepository.find({ relations: ['distribuidor', 'estacion'] });
  }

  async findOne(id: number) {
    const solicitud = await this.solicitudRepository.findOne({ where: { id }, relations: ['distribuidor', 'estacion'] });
    if (!solicitud) throw new NotFoundException('Solicitud no encontrada');
    return solicitud;
  }

  async update(id: number, updateDto: UpdateSolicitudAbastecimientoDto) {
    const solicitud = await this.findOne(id);
    if (updateDto.distribuidorId) solicitud.distribuidor = { id: updateDto.distribuidorId } as Distribuidor;
    if (updateDto.estacionId) solicitud.estacion = { id: updateDto.estacionId } as EstacionServicio;
    
    Object.assign(solicitud, updateDto);
    return this.solicitudRepository.save(solicitud);
  }

  async remove(id: number) {
    const solicitud = await this.findOne(id);
    return this.solicitudRepository.remove(solicitud);
  }
}
