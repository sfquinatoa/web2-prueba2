import { CanMatchFn } from '@angular/router';

import { inject } from '@angular/core';
import { Auth } from '../services/auth';



export const authMatchGuard: CanMatchFn = () => {

  const auth = inject(Auth);

  return auth.isAuthenticated();
};
