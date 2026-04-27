import { Distribuidor } from '../distribuidor/distribuidor.entity';
import { SolicitudAbastecimiento } from '../solicitud-abastecimiento/solicitud-abastecimiento.entity';
import { VentaCombustible } from '../venta-combustible/venta-combustible.entity';
export declare class EstacionServicio {
    id: number;
    nombre: string;
    direccion: string;
    ciudad: string;
    inventarioActual: number;
    precioVenta: number;
    creadoEn: Date;
    distribuidor: Distribuidor;
    solicitudesAbastecimiento: SolicitudAbastecimiento[];
    ventas: VentaCombustible[];
}
