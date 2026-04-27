export declare class CreateEstacionServicioDto {
    nombre: string;
    direccion: string;
    ciudad: string;
    inventarioActual?: number;
    precioVenta: number;
    distribuidorId: number;
}
export declare class UpdateEstacionServicioDto {
    nombre?: string;
    direccion?: string;
    ciudad?: string;
    inventarioActual?: number;
    precioVenta?: number;
    distribuidorId?: number;
}
