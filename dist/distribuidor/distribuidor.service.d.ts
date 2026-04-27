import { Repository } from 'typeorm';
import { Distribuidor } from './distribuidor.entity';
import { CreateDistribuidorDto, UpdateDistribuidorDto } from './distribuidor.dto';
export declare class DistribuidorService {
    private readonly distribuidorRepository;
    constructor(distribuidorRepository: Repository<Distribuidor>);
    create(createDto: CreateDistribuidorDto): Promise<Distribuidor>;
    findAll(): Promise<Distribuidor[]>;
    findOne(id: number): Promise<Distribuidor>;
    update(id: number, updateDto: UpdateDistribuidorDto): Promise<Distribuidor>;
    remove(id: number): Promise<Distribuidor>;
}
