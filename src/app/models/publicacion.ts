import { Empleado } from './empleado';

export interface Publicacion {
  id?: number;
  titulo: string;
  contenido: string;
  imagenAsociada: string; 
  fechaPublicacion: string; 
  vigente: boolean;
  empleadoId?: number;
  empleado?: Empleado;
  createdAt?: string;
  updatedAt?: string;
}