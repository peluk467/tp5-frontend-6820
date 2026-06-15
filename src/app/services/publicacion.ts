import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Publicacion } from '../models/publicacion';

@Injectable({
  providedIn: 'root'
})
export class PublicacionService {
  private apiUrl = 'http://localhost:3000/api/publicacion';

  constructor(private http: HttpClient) { }

  getPublicaciones(): Observable<Publicacion[]> {
    return this.http.get<Publicacion[]>(this.apiUrl);
  }

  createPublicacion(publicacion: Publicacion): Observable<any> {
    return this.http.post<any>(this.apiUrl, publicacion);
  }

  updatePublicacion(id: number, publicacion: Publicacion): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, publicacion);
  }

  deletePublicacion(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  // búsqueda combinada usando Query Params
  buscarPublicaciones(titulo: string, vigente?: boolean): Observable<Publicacion[]> {
    let params = new HttpParams();
    if (titulo) params = params.set('titulo', titulo);
    if (vigente !== undefined && vigente !== null) {
      params = params.set('vigente', String(vigente));
    }
    return this.http.get<Publicacion[]>(`${this.apiUrl}/search`, { params });
  }
}