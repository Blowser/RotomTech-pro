import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { PerfilUsuario } from '../models/perfil-usuario';
import { PerfilUsuarioRequest } from '../models/perfil-usuario-request';

@Injectable({
  providedIn: 'root'
})
export class PerfilService {

  private apiUrl =
    'http://localhost:8080/perfil';

  constructor(
    private http: HttpClient
  ) {}

  obtenerPorId(
    id: number
  ): Observable<PerfilUsuario> {

    return this.http.get<PerfilUsuario>(
      `${this.apiUrl}/${id}`
    );

  }

  actualizar(
    id: number,
    perfil: PerfilUsuarioRequest
  ): Observable<PerfilUsuario> {

    return this.http.put<PerfilUsuario>(
      `${this.apiUrl}/${id}`,
      perfil
    );

  }
}