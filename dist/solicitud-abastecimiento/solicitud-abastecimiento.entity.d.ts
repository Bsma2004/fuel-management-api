import { Distribuidor } from '../distribuidor/distribuidor.entity';
import { EstacionServicio } from '../estacion-servicio/estacion-servicio.entity';
export declare class SolicitudAbastecimiento {
    id: number;
    distribuidor: Distribuidor;
    estacion: EstacionServicio;
    cantidadSolicitada: number;
    estado: string;
    fechaSolicitud: Date;
}
