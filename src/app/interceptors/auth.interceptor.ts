import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { TokenStorageService } from '../services/token-storage.service';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const tokenStorage = inject(TokenStorageService);
    const router = inject(Router);
    const token = tokenStorage.getToken();

    console.log("jwt token is checking ..." + token);

  if (req.method === 'OPTIONS') {
    return next(req);
  }

    if (token) {
        req = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });
    }



    return next(req).pipe(
        catchError((error) => {
            console.error('Interceptor caught error:', error);
            console.error('Request URL:', req.url);

            if (error.status === 401) {
                console.error('401 Unauthorized - Redirecting to login');
                tokenStorage.clearAll();
                router.navigate(['/app/login']);
            }
            else if (error.status === 403) {
                console.error('403 Forbidden - Access denied to this resource');
                // Don't redirect on 403, just let the component handle the error
            }
            return throwError(() => error);
        })
    );
};
