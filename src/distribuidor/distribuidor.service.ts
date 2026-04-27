import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Distribuidor } from './distribuidor.entity';
import { CreateDistribuidorDto, UpdateDistribuidorDto } from './distribuidor.dto';

@Injectable()
export class DistribuidorService {
  constructor(
    @InjectRepository(Distribuidor)
    private readonly distribuidorRepository: Repository<Distribuidor>,
  ) {}

  create(createDto: CreateDistribuidorDto) {
    const distribuidor = this.distribuidorRepository.create(createDto);
    return this.distribuidorRepository.save(distribuidor);
  }

  findAll() {
    return this.distribuidorRepository.find({ relations: ['estacionesServicio'] });
  }

  async findOne(id: number) {
    const distribuidor = await this.distribuidorRepository.findOne({ where: { id }, relations: ['estacionesServicio'] });
    if (!distribuidor) throw new NotFoundException('Distribuidor no encontrado');
    return distribuidor;
  }

  async update(id: number, updateDto: UpdateDistribuidorDto) {
    const distribuidor = await this.findOne(id);
    Object.assign(distribuidor, updateDto);
    return this.distribuidorRepository.save(distribuidor);
  }

  async remove(id: number) {
    const distribuidor = await this.findOne(id);
    return this.distribuidorRepository.remove(distribuidor);
  }
}
