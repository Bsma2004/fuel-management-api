import { Repository } from 'typeorm';
import { UsuarioComprador } from './usuario-comprador.entity';
import { CreateUsuarioCompradorDto, UpdateUsuarioCompradorDto } from './usuario-comprador.dto';
export declare class UsuarioCompradorService {
    private readonly usuarioCompradorRepository;
    constructor(usuarioCompradorRepository: Repository<UsuarioComprador>);
    create(createDto: CreateUsuarioCompradorDto): Promise<UsuarioComprador>;
    findAll(): Promise<UsuarioComprador[]>;
    findOne(id: number): Promise<UsuarioComprador>;
    update(id: number, updateDto: UpdateUsuarioCompradorDto): Promise<UsuarioComprador>;
    remove(id: number): Promise<UsuarioComprador>;
}
