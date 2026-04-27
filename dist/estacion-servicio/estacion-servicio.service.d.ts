import { Repository } from 'typeorm';
import { EstacionServicio } from './estacion-servicio.entity';
import { CreateEstacionServicioDto, UpdateEstacionServicioDto } from './estacion-servicio.dto';
export declare class EstacionServicioService {
    private readonly estacionServicioRepository;
    constructor(estacionServicioRepository: Repository<EstacionServicio>);
    create(createDto: CreateEstacionServicioDto): Promise<EstacionServicio>;
    findAll(): Promise<EstacionServicio[]>;
    findOne(id: number): Promise<EstacionServicio>;
    update(id: number, updateDto: UpdateEstacionServicioDto): Promise<EstacionServicio>;
    remove(id: number): Promise<EstacionServicio>;
}
