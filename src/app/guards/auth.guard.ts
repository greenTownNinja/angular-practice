import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Functional guard: return true to allow, or a UrlTree to redirect elsewhere.
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.loggedIn() ? true : router.createUrlTree(['/level-3/guards']);
};
