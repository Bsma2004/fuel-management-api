import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EstacionServicio } from './estacion-servicio.entity';
import { CreateEstacionServicioDto, UpdateEstacionServicioDto } from './estacion-servicio.dto';
import { Distribuidor } from '../distribuidor/distribuidor.entity';

@Injectable()
export class EstacionServicioService {
  constructor(
    @InjectRepository(EstacionServicio)
    private readonly estacionServicioRepository: Repository<EstacionServicio>,
  ) {}

  async create(createDto: CreateEstacionServicioDto) {
    const estacion = this.estacionServicioRepository.create({
      ...createDto,
      distribuidor: { id: createDto.distribuidorId } as Distribuidor,
    });
    return this.estacionServicioRepository.save(estacion);
  }

  findAll() {
    return this.estacionServicioRepository.find({ relations: ['distribuidor'] });
  }

  async findOne(id: number) {
    const estacion = await this.estacionServicioRepository.findOne({ where: { id }, relations: ['distribuidor'] });
    if (!estacion) throw new NotFoundException('EstacionServicio no encontrada');
    return estacion;
  }

  async update(id: number, updateDto: UpdateEstacionServicioDto) {
    const estacion = await this.findOne(id);
    if (updateDto.distribuidorId) {
      estacion.distribuidor = { id: updateDto.distribuidorId } as Distribuidor;
    }
    Object.assign(estacion, updateDto);
    return this.estacionServicioRepository.save(estacion);
  }

  async remove(id: number) {
    const estacion = await this.findOne(id);
    return this.estacionServicioRepository.remove(estacion);
  }
}
