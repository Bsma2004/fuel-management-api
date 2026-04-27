import { Repository } from 'typeorm';
import { EntidadReguladora } from './entidad-reguladora.entity';
import { CreateEntidadReguladoraDto, UpdateEntidadReguladoraDto } from './entidad-reguladora.dto';
export declare class EntidadReguladoraService {
    private readonly entidadReguladoraRepository;
    constructor(entidadReguladoraRepository: Repository<EntidadReguladora>);
    create(createDto: CreateEntidadReguladoraDto): Promise<EntidadReguladora>;
    findAll(): Promise<EntidadReguladora[]>;
    findOne(id: number): Promise<EntidadReguladora>;
    update(id: number, updateDto: UpdateEntidadReguladoraDto): Promise<EntidadReguladora>;
    remove(id: number): Promise<EntidadReguladora>;
}
