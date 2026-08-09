import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const roleGuard = (allowedRoles: string[]): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const currentRole = authService.currentRole();

    if (currentRole && allowedRoles.includes(currentRole)) {
      return true;
    }

    router.navigate(['/']);
    return false;
  };
};
