import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Usuario {
  username: string;
  password: string;
  nombre: string;
  rol: 'administrador' | 'cliente';
}

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private usuarios: Usuario[] = [
    {
      username: 'admin',
      password: 'admin123',
      nombre: 'Administrador',
      rol: 'administrador'
    },
    {
      username: 'cliente',
      password: 'cliente123',
      nombre: 'Cliente',
      rol: 'cliente'
    }
  ];

  private usuarioActualSubject =
    new BehaviorSubject<Usuario | null>(this.obtenerUsuarioGuardado());

  usuarioActual$ = this.usuarioActualSubject.asObservable();

  constructor() {}

  login(username: string, password: string): boolean {

    const usuario = this.usuarios.find(
      u =>
        u.username === username &&
        u.password === password
    );

    if (usuario) {

      localStorage.setItem(
        'usuario',
        JSON.stringify(usuario)
      );

      this.usuarioActualSubject.next(usuario);

      return true;
    }
    return false;
  }

  logout(): void {

    localStorage.removeItem('usuario');

    this.usuarioActualSubject.next(null);
  }

  isAuthenticated(): boolean {

    return this.usuarioActualSubject.value !== null;
  }

  getUsuarioActual(): Usuario | null {

    return this.usuarioActualSubject.value;
  }

  getRole(): string | null {

    const usuario = this.getUsuarioActual();

    return usuario ? usuario.rol : null;
  }

  isAdmin(): boolean {

    return this.getRole() === 'administrador';
  }

  private obtenerUsuarioGuardado(): Usuario | null {

    const usuarioGuardado =
      localStorage.getItem('usuario');

    if (!usuarioGuardado) {
      return null;
    }

    try {

      return JSON.parse(usuarioGuardado);

    } catch (error) {

      localStorage.removeItem('usuario');

      return null;
    }
  }
}