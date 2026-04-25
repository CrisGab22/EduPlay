import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { Routes } from '../types/enums/Routes';

export const roleGuard: CanActivateFn = (activatedRoute: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    return router.createUrlTree([Routes.Login]);
  }
  
  let route = activatedRoute.routeConfig?.path as Routes;

  if(route === Routes.Login) {
    return router.createUrlTree([Routes.Home]);
  }

  if (!authService.userCanAccessRoute(route)) {
    return router.createUrlTree([Routes.Unauthorized]);
  }

  return true;
};