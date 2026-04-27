import { EstacionServicioService } from './estacion-servicio.service';
import { CreateEstacionServicioDto, UpdateEstacionServicioDto } from './estacion-servicio.dto';
export declare class EstacionServicioController {
    private readonly estacionServicioService;
    constructor(estacionServicioService: EstacionServicioService);
    create(createDto: CreateEstacionServicioDto): Promise<import("./estacion-servicio.entity").EstacionServicio>;
    findAll(): Promise<import("./estacion-servicio.entity").EstacionServicio[]>;
    findOne(id: number): Promise<import("./estacion-servicio.entity").EstacionServicio>;
    update(id: number, updateDto: UpdateEstacionServicioDto): Promise<import("./estacion-servicio.entity").EstacionServicio>;
    remove(id: number): Promise<import("./estacion-servicio.entity").EstacionServicio>;
}
