import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transaccion } from '../models/transaccion';

@Injectable({
  providedIn: 'root'
})
export class TransaccionService {
  private apiUrl = 'http://localhost:3000/api/transaccion';

  constructor(private http: HttpClient) { }

  getTransacciones(): Observable<Transaccion[]> {
    return this.http.get<Transaccion[]>(this.apiUrl);
  }

  createTransaccion(transaccion: Transaccion): Observable<any> {
    return this.http.post<any>(this.apiUrl, transaccion);
  }

  getTransaccionesByEmail(email: string): Observable<Transaccion[]> {
    return this.http.get<Transaccion[]>(`${this.apiUrl}/cliente/${email}`);
  }

  getTransaccionesByIdiomas(origen: string, destino: string): Observable<Transaccion[]> {
    return this.http.get<Transaccion[]>(`${this.apiUrl}/origen-destino/${origen}/${destino}`);
  }
}