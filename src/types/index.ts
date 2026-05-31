// Módulo 1 - Personas
export interface Persona {
    id?: number;
    dpi: string;
    nombres: string;
    apellidos: string;
    fecha_nacimiento: string;
    genero: 'M' | 'F';
    direccion?: string;
    telefono?: string;
    correo?: string;
    created_at?: string;
    updated_at?: string;
}

// Módulo 2 - Tributario
export interface Impuesto {
    id: number;
    nombre: string;
    descripcion?: string;
    porcentaje: number;
    activo: boolean;
}

export interface RegistroTributario {
    id?: number;
    persona_id: number;
    impuesto_id: number;
    monto_base: number;
    monto_calculado: number;
    fecha_registro: string;
    estado: 'pendiente' | 'pagado' | 'anulado';
    impuesto?: string;
    porcentaje?: number;
    nombres?: string;
    apellidos?: string;
}

export interface CreateRegistroTributario {
    dpi: string;
    impuesto_id: number;
    monto_base: number;
    fecha_registro: string;
}

// Módulo 3 - Bancario
export interface TipoCambio {
    id: number;
    fecha: string;
    quetzales_por_dolar: number;
    fuente: string;
    created_at?: string;
}

export interface Conversion {
    de: 'GTQ' | 'USD';
    a: 'GTQ' | 'USD';
    monto: number;
    resultado: string;
    tipo_cambio: number;
}

export interface ConversionRequest {
    monto: number;
    de: 'GTQ' | 'USD';
}