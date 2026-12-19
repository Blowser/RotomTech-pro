import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-recuperar-password',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './recuperar-password.html',
  styleUrl: './recuperar-password.css'
})
export class RecuperarPassword {

  correo = '';
  mensaje = '';
  esError = false;

  private apiUrl =
    'http://localhost:8080/usuarios/recuperar-password';

  constructor(
    private http: HttpClient
  ) {}

  // Envía una solicitud de recuperación simulada al backend.
  recuperarPassword(): void {

    this.mensaje = '';
    this.esError = false;

    // Comprueba que el usuario haya ingresado un correo válido.
    if (!this.correo.trim()) {
      this.esError = true;
      this.mensaje = 'Debes ingresar un correo electrónico.';
      return;
    }

    // Envía el correo al endpoint de Spring Boot.
    this.http.post<{ mensaje: string }>(
      this.apiUrl,
      {
        correo: this.correo.trim()
      }
    ).subscribe({

      // El backend devuelve una confirmación genérica.
      next: (respuesta) => {

        this.esError = false;
        this.mensaje = respuesta.mensaje;

        // Limpia el formulario después de la solicitud.
        this.correo = '';

      },

      // Muestra un error si falla la comunicación.
      error: () => {

        this.esError = true;
        this.mensaje =
          'No fue posible procesar la solicitud. Inténtalo nuevamente.';

      }

    });

  }

}