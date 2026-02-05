import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';

export const authGuard: CanActivateFn = (route, state) => {
    const tokenStorage = inject(TokenStorageService);
    const router = inject(Router);

    if (tokenStorage.isLoggedIn()) {
        return true;
    }

    router.navigate(['/app/login'], {
        queryParams: { returnUrl: state.url }
    });
    return false;
};
