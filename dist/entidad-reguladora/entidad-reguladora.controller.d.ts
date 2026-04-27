import { EntidadReguladoraService } from './entidad-reguladora.service';
import { CreateEntidadReguladoraDto, UpdateEntidadReguladoraDto } from './entidad-reguladora.dto';
export declare class EntidadReguladoraController {
    private readonly entidadReguladoraService;
    constructor(entidadReguladoraService: EntidadReguladoraService);
    create(createDto: CreateEntidadReguladoraDto): Promise<import("./entidad-reguladora.entity").EntidadReguladora>;
    findAll(): Promise<import("./entidad-reguladora.entity").EntidadReguladora[]>;
    findOne(id: number): Promise<import("./entidad-reguladora.entity").EntidadReguladora>;
    update(id: number, updateDto: UpdateEntidadReguladoraDto): Promise<import("./entidad-reguladora.entity").EntidadReguladora>;
    remove(id: number): Promise<import("./entidad-reguladora.entity").EntidadReguladora>;
}
