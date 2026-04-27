import { UsuarioCompradorService } from './usuario-comprador.service';
import { CreateUsuarioCompradorDto, UpdateUsuarioCompradorDto } from './usuario-comprador.dto';
export declare class UsuarioCompradorController {
    private readonly usuarioCompradorService;
    constructor(usuarioCompradorService: UsuarioCompradorService);
    create(createDto: CreateUsuarioCompradorDto): Promise<import("./usuario-comprador.entity").UsuarioComprador>;
    findAll(): Promise<import("./usuario-comprador.entity").UsuarioComprador[]>;
    findOne(id: number): Promise<import("./usuario-comprador.entity").UsuarioComprador>;
    update(id: number, updateDto: UpdateUsuarioCompradorDto): Promise<import("./usuario-comprador.entity").UsuarioComprador>;
    remove(id: number): Promise<import("./usuario-comprador.entity").UsuarioComprador>;
}
