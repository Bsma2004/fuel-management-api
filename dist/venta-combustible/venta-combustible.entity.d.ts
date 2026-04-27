import { EstacionServicio } from '../estacion-servicio/estacion-servicio.entity';
import { UsuarioComprador } from '../usuario-comprador/usuario-comprador.entity';
export declare class VentaCombustible {
    id: number;
    estacion: EstacionServicio;
    comprador: UsuarioComprador;
    litros: number;
    precioUnitario: number;
    total: number;
    subsidioAplicado: boolean;
    fecha: Date;
}
