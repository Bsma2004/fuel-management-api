import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VentaCombustible } from './venta-combustible.entity';
import { CreateVentaCombustibleDto, UpdateVentaCombustibleDto } from './venta-combustible.dto';
import { EstacionServicio } from '../estacion-servicio/estacion-servicio.entity';
import { UsuarioComprador } from '../usuario-comprador/usuario-comprador.entity';

@Injectable()
export class VentaCombustibleService {
  constructor(
    @InjectRepository(VentaCombustible)
    private readonly ventaRepository: Repository<VentaCombustible>,
  ) {}

  async create(createDto: CreateVentaCombustibleDto) {
    const venta = this.ventaRepository.create({
      ...createDto,
      estacion: { id: createDto.estacionId } as EstacionServicio,
      comprador: { id: createDto.compradorId } as UsuarioComprador,
    });
    return this.ventaRepository.save(venta);
  }

  findAll() {
    return this.ventaRepository.find({ relations: ['estacion', 'comprador'] });
  }

  async findOne(id: number) {
    const venta = await this.ventaRepository.findOne({ where: { id }, relations: ['estacion', 'comprador'] });
    if (!venta) throw new NotFoundException('Venta no encontrada');
    return venta;
  }

  async update(id: number, updateDto: UpdateVentaCombustibleDto) {
    const venta = await this.findOne(id);
    if (updateDto.estacionId) venta.estacion = { id: updateDto.estacionId } as EstacionServicio;
    if (updateDto.compradorId) venta.comprador = { id: updateDto.compradorId } as UsuarioComprador;

    Object.assign(venta, updateDto);
    return this.ventaRepository.save(venta);
  }

  async remove(id: number) {
    const venta = await this.findOne(id);
    return this.ventaRepository.remove(venta);
  }
}
