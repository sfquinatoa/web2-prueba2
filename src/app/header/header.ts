import {Component} from '@angular/core';

import {Router,RouterLink, RouterLinkActive} from '@angular/router';

import {CommonModule} from '@angular/common';

import { Auth } from '../services/auth';

@Component({
  selector: 'app-header',

  standalone: true,

  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive
  ],

  templateUrl: './header.html',

  styleUrl: './header.css'
})
export class HeaderComponent {

  constructor(
    public auth: Auth,
    private router: Router
  ) {}

  logout(): void {

    this.auth.logout();

    this.router.navigate(['/login']);
  }
}