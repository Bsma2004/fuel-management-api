import { VentaCombustibleService } from './venta-combustible.service';
import { CreateVentaCombustibleDto, UpdateVentaCombustibleDto } from './venta-combustible.dto';
export declare class VentaCombustibleController {
    private readonly ventaService;
    constructor(ventaService: VentaCombustibleService);
    create(createDto: CreateVentaCombustibleDto): Promise<import("./venta-combustible.entity").VentaCombustible>;
    findAll(): Promise<import("./venta-combustible.entity").VentaCombustible[]>;
    findOne(id: number): Promise<import("./venta-combustible.entity").VentaCombustible>;
    update(id: number, updateDto: UpdateVentaCombustibleDto): Promise<import("./venta-combustible.entity").VentaCombustible>;
    remove(id: number): Promise<import("./venta-combustible.entity").VentaCombustible>;
}
