import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-usuarios',
  imports: [CommonModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class Usuarios {

  usuarios = [
    {
      nombre: 'Administrador',
      usuario: 'admin',
      rol: 'administrador'
    },
    {
      nombre: 'Cliente',
      usuario: 'cliente',
      rol: 'cliente'
    }
  ];

}
