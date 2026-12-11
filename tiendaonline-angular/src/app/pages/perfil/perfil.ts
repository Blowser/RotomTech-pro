import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { PerfilService } from '../../services/perfil';

import { PerfilUsuario } from '../../models/perfil-usuario';

import { PerfilUsuarioRequest } from '../../models/perfil-usuario-request';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class Perfil implements OnInit {

  perfil!: PerfilUsuario;

  nombre = '';

  correo = '';

  password = '';

  mensaje = '';

  constructor(
    private perfilService: PerfilService
  ) {}

  ngOnInit(): void {

    this.cargarPerfil();

  }

  cargarPerfil(): void {

    const usuarioGuardado =
      sessionStorage.getItem('usuario');

    if (!usuarioGuardado) {
      return;
    }

    const usuario =
      JSON.parse(usuarioGuardado);

    this.perfilService
      .obtenerPorId(usuario.id)
      .subscribe(data => {

        this.perfil = data;

        this.nombre = data.nombre;

        this.correo = data.correo;

      });

  }

  guardarCambios(): void {

    const usuarioGuardado =
      sessionStorage.getItem('usuario');

    if (!usuarioGuardado) {
      return;
    }

    const usuario =
      JSON.parse(usuarioGuardado);

    const request: PerfilUsuarioRequest = {

      nombre: this.nombre,

      correo: this.correo,

      password: this.password

    };

    this.perfilService
      .actualizar(
        usuario.id,
        request
      )
      .subscribe({

        next: () => {

          sessionStorage.setItem(
            'usuario',
            JSON.stringify({
              ...usuario,
              nombre: this.nombre,
              correo: this.correo
            })
          );

          this.password = '';

          this.mensaje =
            'Perfil actualizado correctamente';

          this.cargarPerfil();

          setTimeout(() => {
            this.mensaje = '';
          }, 3000);

        },

        error: () => {

          this.mensaje =
            'Error al actualizar perfil';

        }

      });

  }

}