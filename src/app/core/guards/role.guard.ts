import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { UserRole } from '../../shared/models/models';

export const roleGuard: (role: UserRole) => CanActivateFn = (requiredRole: UserRole) => {
    return () => {
        const authService = inject(AuthService);
        const router = inject(Router);

        if (authService.hasRole(requiredRole)) {
            return true;
        }

        // Redirect logic
        const currentUser = authService.currentUser();
        if (!currentUser) {
            return router.createUrlTree(['/login']);
        }

        // Redirect to their home if authorized but wrong role
        if (currentUser.role === 'ENDUSER') {
            return router.createUrlTree(['/enduser/my-tickets']);
        }
        return router.createUrlTree(['/support/dashboard']);
    };
};
