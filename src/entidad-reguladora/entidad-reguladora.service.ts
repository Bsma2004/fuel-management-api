import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EntidadReguladora } from './entidad-reguladora.entity';
import { CreateEntidadReguladoraDto, UpdateEntidadReguladoraDto } from './entidad-reguladora.dto';

@Injectable()
export class EntidadReguladoraService {
  constructor(
    @InjectRepository(EntidadReguladora)
    private readonly entidadReguladoraRepository: Repository<EntidadReguladora>,
  ) {}

  create(createDto: CreateEntidadReguladoraDto) {
    const entidad = this.entidadReguladoraRepository.create(createDto);
    return this.entidadReguladoraRepository.save(entidad);
  }

  findAll() {
    return this.entidadReguladoraRepository.find();
  }

  async findOne(id: number) {
    const entidad = await this.entidadReguladoraRepository.findOneBy({ id });
    if (!entidad) throw new NotFoundException('Entidad no encontrada');
    return entidad;
  }

  async update(id: number, updateDto: UpdateEntidadReguladoraDto) {
    const entidad = await this.findOne(id);
    Object.assign(entidad, updateDto);
    return this.entidadReguladoraRepository.save(entidad);
  }

  async remove(id: number) {
    const entidad = await this.findOne(id);
    return this.entidadReguladoraRepository.remove(entidad);
  }
}
