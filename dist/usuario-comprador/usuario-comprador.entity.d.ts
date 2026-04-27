import { VentaCombustible } from '../venta-combustible/venta-combustible.entity';
export declare class UsuarioComprador {
    id: number;
    nombre: string;
    cedula: string;
    email: string;
    telefono: string;
    aplicaSubsidio: boolean;
    creadoEn: Date;
    compras: VentaCombustible[];
}
