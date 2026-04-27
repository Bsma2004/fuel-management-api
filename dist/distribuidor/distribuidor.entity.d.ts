import { EstacionServicio } from '../estacion-servicio/estacion-servicio.entity';
import { SolicitudAbastecimiento } from '../solicitud-abastecimiento/solicitud-abastecimiento.entity';
export declare class Distribuidor {
    id: number;
    nombre: string;
    nit: string;
    ciudad: string;
    capacidadTanques: number;
    activo: boolean;
    creadoEn: Date;
    estacionesServicio: EstacionServicio[];
    solicitudesAbastecimiento: SolicitudAbastecimiento[];
}
