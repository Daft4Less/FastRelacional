// src/app/interfaces/persona.ts
import { Pais } from "./pais";

export interface Persona {
    cedula: string;
    nombre: string;
    direccion?: string;
    pais_id?: number;
    pais?: Pais;
}
