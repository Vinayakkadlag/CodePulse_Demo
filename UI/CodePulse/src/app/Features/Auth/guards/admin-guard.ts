import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const user = authService.user();
  const router = inject(Router);

  if(!user){
    router.navigate(['/login']);
    return false;
  }

  const isWriter = user.Roles.includes("Writer");
  
  if(!isWriter){
    authService.logout();
    return false;
  }

  return true;
};
