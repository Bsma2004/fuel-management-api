export declare class CreateVentaCombustibleDto {
    estacionId: number;
    compradorId: number;
    litros: number;
    precioUnitario: number;
    total: number;
    subsidioAplicado?: boolean;
}
export declare class UpdateVentaCombustibleDto {
    estacionId?: number;
    compradorId?: number;
    litros?: number;
    precioUnitario?: number;
    total?: number;
    subsidioAplicado?: boolean;
}
