import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsuarioComprador } from './usuario-comprador.entity';
import { CreateUsuarioCompradorDto, UpdateUsuarioCompradorDto } from './usuario-comprador.dto';

@Injectable()
export class UsuarioCompradorService {
  constructor(
    @InjectRepository(UsuarioComprador)
    private readonly usuarioCompradorRepository: Repository<UsuarioComprador>,
  ) {}

  create(createDto: CreateUsuarioCompradorDto) {
    const usuario = this.usuarioCompradorRepository.create(createDto);
    return this.usuarioCompradorRepository.save(usuario);
  }

  findAll() {
    return this.usuarioCompradorRepository.find();
  }

  async findOne(id: number) {
    const usuario = await this.usuarioCompradorRepository.findOneBy({ id });
    if (!usuario) throw new NotFoundException('UsuarioComprador no encontrado');
    return usuario;
  }

  async update(id: number, updateDto: UpdateUsuarioCompradorDto) {
    const usuario = await this.findOne(id);
    Object.assign(usuario, updateDto);
    return this.usuarioCompradorRepository.save(usuario);
  }

  async remove(id: number) {
    const usuario = await this.findOne(id);
    return this.usuarioCompradorRepository.remove(usuario);
  }
}
