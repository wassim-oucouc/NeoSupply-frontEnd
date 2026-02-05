import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthServiceService } from '../services/auth-service.service';

export const managerGuard = () => {
    const authService = inject(AuthServiceService);
    const router = inject(Router);

    if (authService.isLoggedIn() && authService.isManager()) {
        return true;
    }

    router.navigate(['/app/login']);
    return false;
};
