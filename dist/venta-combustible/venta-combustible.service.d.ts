import { Repository } from 'typeorm';
import { VentaCombustible } from './venta-combustible.entity';
import { CreateVentaCombustibleDto, UpdateVentaCombustibleDto } from './venta-combustible.dto';
export declare class VentaCombustibleService {
    private readonly ventaRepository;
    constructor(ventaRepository: Repository<VentaCombustible>);
    create(createDto: CreateVentaCombustibleDto): Promise<VentaCombustible>;
    findAll(): Promise<VentaCombustible[]>;
    findOne(id: number): Promise<VentaCombustible>;
    update(id: number, updateDto: UpdateVentaCombustibleDto): Promise<VentaCombustible>;
    remove(id: number): Promise<VentaCombustible>;
}
