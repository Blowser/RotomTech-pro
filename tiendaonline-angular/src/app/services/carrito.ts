import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CarritoItem } from '../models/carrito-item';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8282/carrito';

  // Obtiene los productos guardados por un usuario.
  obtenerPorUsuario(usuarioId: number): Observable<CarritoItem[]> {
    return this.http.get<CarritoItem[]>(
      `${this.apiUrl}/${usuarioId}`
    );
  }

  // Agrega un producto al carrito.
  agregar(item: Omit<CarritoItem, 'id'>): Observable<CarritoItem> {
    return this.http.post<CarritoItem>(
      this.apiUrl,
      item
    );
  }

  // Elimina un producto del carrito del usuario.
  eliminar(usuarioId: number, productoId: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${usuarioId}/${productoId}`
    );
  }
}