import { DistribuidorService } from './distribuidor.service';
import { CreateDistribuidorDto, UpdateDistribuidorDto } from './distribuidor.dto';
export declare class DistribuidorController {
    private readonly distribuidorService;
    constructor(distribuidorService: DistribuidorService);
    create(createDto: CreateDistribuidorDto): Promise<import("./distribuidor.entity").Distribuidor>;
    findAll(): Promise<import("./distribuidor.entity").Distribuidor[]>;
    findOne(id: number): Promise<import("./distribuidor.entity").Distribuidor>;
    update(id: number, updateDto: UpdateDistribuidorDto): Promise<import("./distribuidor.entity").Distribuidor>;
    remove(id: number): Promise<import("./distribuidor.entity").Distribuidor>;
}
