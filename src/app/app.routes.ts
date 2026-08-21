import { Routes } from '@angular/router';
import { Inventario } from './inventario/inventario';
import { Contacto } from './contacto/contacto';
import { authGuard } from './guards/auth-guard';
import { Usuarios } from './admin/usuarios/usuarios';
import { Reportes } from './admin/reportes/reportes';
import { Admin } from './admin/admin/admin';
import { unsavedChangesGuard } from './guards/unsaved-guard';
import { adminChildGuard } from './guards/admin-guard';
import { Home } from './home/home';
import { Login } from './login/login';

export const routes: Routes = [
  {path: '',redirectTo: 'home',pathMatch: 'full'},

  {path: 'home',component: Home},

  {path: 'login',component: Login},

  {path: 'inventario',component: Inventario,canActivate: [authGuard]},

  {path: 'contacto',component: Contacto,canDeactivate: [unsavedChangesGuard]},

  {path: 'admin',component: Admin,canActivateChild: [adminChildGuard],
    children: [
      {
        path: 'usuarios',
        component: Usuarios
      },
      {
        path: 'reportes',
        component: Reportes
      }
    ]
  },

  {
    path: '**',
    redirectTo: 'home'
  }
];
