import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Socio } from '../models/socio';

@Injectable({
  providedIn: 'root'
})
export class SocioService {

  private apiUrl = 'http://localhost:3000/api/socio';

  constructor(private http: HttpClient) { }

  getSocios(): Observable<Socio[]> {
    return this.http.get<Socio[]>(this.apiUrl);
  }

getSociosActivos(): Observable<Socio[]> {
  return this.http.get<Socio[]>(`${this.apiUrl}/activos`);
}

  createSocio(socio: Socio): Observable<Socio> {
    return this.http.post<Socio>(this.apiUrl, socio);
  }

  updateSocio(id: number, socio: Socio): Observable<Socio> {
    return this.http.put<Socio>(`${this.apiUrl}/${id}`, socio);
  }

  deleteSocio(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}