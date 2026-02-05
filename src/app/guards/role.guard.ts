import { inject } from '@angular/core';
import { Router, CanActivateFn, ActivatedRouteSnapshot } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
    const tokenStorage = inject(TokenStorageService);
    const router = inject(Router);

    const user = tokenStorage.getUser();
    const requiredRoles = route.data['roles'] as string[];

    if (!user || !user.roles) {
        router.navigate(['/app/login']);
        return false;
    }

    const hasRole = requiredRoles.some(role => user.roles.includes(role));

    if (!hasRole) {
        router.navigate(['/app/login']);
        return false;
    }

    return true;
};
