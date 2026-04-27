import { SolicitudAbastecimientoService } from './solicitud-abastecimiento.service';
import { CreateSolicitudAbastecimientoDto, UpdateSolicitudAbastecimientoDto } from './solicitud-abastecimiento.dto';
export declare class SolicitudAbastecimientoController {
    private readonly solicitudService;
    constructor(solicitudService: SolicitudAbastecimientoService);
    create(createDto: CreateSolicitudAbastecimientoDto): Promise<import("./solicitud-abastecimiento.entity").SolicitudAbastecimiento>;
    findAll(): Promise<import("./solicitud-abastecimiento.entity").SolicitudAbastecimiento[]>;
    findOne(id: number): Promise<import("./solicitud-abastecimiento.entity").SolicitudAbastecimiento>;
    update(id: number, updateDto: UpdateSolicitudAbastecimientoDto): Promise<import("./solicitud-abastecimiento.entity").SolicitudAbastecimiento>;
    remove(id: number): Promise<import("./solicitud-abastecimiento.entity").SolicitudAbastecimiento>;
}
