export interface Transaccion {
  id?: number;
  idiomaOrigen: string;
  textoOrigen: string;
  idiomaDestino: string;
  textoDestino: string;
  emailCliente: string;
  createdAt?: string;
  updatedAt?: string;
}