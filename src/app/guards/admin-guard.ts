import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';


import { Auth } from '../services/auth';

export const adminChildGuard: CanActivateChildFn = (
  childRoute,
  state
) => {

  const auth = inject(Auth);
  const router = inject(Router);

  if (!auth.isAuthenticated()) {

    return router.createUrlTree([
      '/login'
    ]);
  }

  if (!auth.isAdmin()) {

    return router.createUrlTree([
      '/acceso-denegado'
    ]);
  }

  return true;
};