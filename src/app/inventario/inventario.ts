import { Component } from '@angular/core';

@Component({
  selector: 'app-inventario',
  imports: [],
  templateUrl: './inventario.html',
  styleUrl: './inventario.css',
})
export class Inventario {

  productos = [
    {
      id: 1,
      nombre: 'Laptop',
      precio: 850,
      stock: 10
    },
    {
      id: 2,
      nombre: 'Teclado',
      precio: 45,
      stock: 25
    },
    {
      id: 3,
      nombre: 'Mouse',
      precio: 25,
      stock: 40
    },
    {
      id: 4,
      nombre: 'Monitor',
      precio: 300,
      stock: 8
    }
  ];

}
