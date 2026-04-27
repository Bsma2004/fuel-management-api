import { Repository } from 'typeorm';
import { SolicitudAbastecimiento } from './solicitud-abastecimiento.entity';
import { CreateSolicitudAbastecimientoDto, UpdateSolicitudAbastecimientoDto } from './solicitud-abastecimiento.dto';
export declare class SolicitudAbastecimientoService {
    private readonly solicitudRepository;
    constructor(solicitudRepository: Repository<SolicitudAbastecimiento>);
    create(createDto: CreateSolicitudAbastecimientoDto): Promise<SolicitudAbastecimiento>;
    findAll(): Promise<SolicitudAbastecimiento[]>;
    findOne(id: number): Promise<SolicitudAbastecimiento>;
    update(id: number, updateDto: UpdateSolicitudAbastecimientoDto): Promise<SolicitudAbastecimiento>;
    remove(id: number): Promise<SolicitudAbastecimiento>;
}
